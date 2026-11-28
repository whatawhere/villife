import worker from "../docs/worker/catalog-worker.js";

const store = new Map();
const follows = [];
const users = new Map([
  ["usr-a", { id: "usr-a", email: "a@test.org", display_name: "A", role: "user", token_version: 0 }],
  ["usr-b", { id: "usr-b", email: "b@test.org", display_name: "B", role: "user", token_version: 0 }]
]);

const db = {
  prepare(sql) {
    let params = [];
    const statement = {
      bind(...values) {
        params = values;
        return statement;
      },
      async all() {
        return { results: [] };
      },
      async first() {
        if (sql.includes("rate_limits")) {
          const row = store.get(params[0]);
          return row ? { count: row.count, start: row.start } : null;
        }
        if (sql.includes("FROM users WHERE id = ?")) return users.get(params[0]) || null;
        return null;
      },
      async run() {
        if (sql.includes("INSERT INTO rate_limits")) {
          store.set(params[0], { count: 1, start: params[1] });
        } else if (sql.includes("UPDATE rate_limits")) {
          const row = store.get(params[1]);
          if (row) row.count = params[0];
        } else if (sql.includes("INSERT OR IGNORE INTO follows")) {
          follows.push(params[0]);
        }
        return { success: true };
      }
    };
    return statement;
  }
};

const env = { AUTH_SECRET: "test-secret", DB: db, MEDIA: {} };

function base64url(bytes) {
  let binary = "";
  new Uint8Array(bytes).forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function tokenFor(id, email) {
  const body = base64url(new TextEncoder().encode(JSON.stringify({ sub: id, email: email, ver: 0, exp: Date.now() + 60000 })));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("test-secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = base64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
  return body + "." + signature;
}

function call(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Origin", "https://villife.org");
  return worker.fetch(new Request("https://api.villife.org" + path, {
    headers: headers,
    method: options.method || "GET",
    body: options.body
  }), env);
}

Deno.test("health reports bindings", async () => {
  const response = await call("/health");
  const body = await response.json();
  if (response.status !== 200) throw new Error("health status " + response.status);
  if (!body.ready || !body.db || !body.r2) throw new Error("health bindings missing");
  if (response.headers.get("Access-Control-Allow-Origin") !== "https://villife.org") throw new Error("missing CORS header");
});

Deno.test("preflight returns CORS", async () => {
  const response = await worker.fetch(new Request("https://api.villife.org/health", { method: "OPTIONS", headers: { Origin: "https://villife.org" } }), env);
  if (response.headers.get("Access-Control-Allow-Origin") !== "https://villife.org") throw new Error("missing CORS header");
});

Deno.test("csrf issues token and cookie", async () => {
  const response = await call("/auth/csrf");
  const body = await response.json();
  if (!body.token) throw new Error("missing csrf token");
  if (!response.headers.get("Set-Cookie")?.includes("csrf=")) throw new Error("missing csrf cookie");
});

Deno.test("auth endpoints are rate limited", async () => {
  store.clear();
  let limited = false;
  for (let index = 0; index < 35; index += 1) {
    const response = await call("/auth/csrf");
    if (response.status === 429) {
      limited = true;
      break;
    }
  }
  if (!limited) throw new Error("rate limit did not trigger");
});

Deno.test("IDOR: sync owner must match session", async () => {
  store.clear();
  const token = await tokenFor("usr-a", "a@test.org");
  const headers = { Authorization: "Bearer " + token };
  const own = await call("/sync/usr-a", { headers: headers });
  if (own.status !== 200) throw new Error("own sync status " + own.status);
  const other = await call("/sync/usr-b", { headers: headers });
  if (other.status !== 403) throw new Error("foreign sync status " + other.status);
});

Deno.test("IDOR: follow uses session identity", async () => {
  store.clear();
  follows.length = 0;
  const token = await tokenFor("usr-a", "a@test.org");
  const response = await call("/users/ar-1/follow", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ followerId: "usr-b" })
  });
  if (response.status !== 200) throw new Error("follow status " + response.status);
  if (follows[0] !== "usr-a") throw new Error("follower spoofed: " + follows[0]);
});

Deno.test("account recovery endpoints gate access", async () => {
  store.clear();
  const ghost = await tokenFor("usr-ghost", "ghost@test.org");
  for (const path of ["/auth/password/change", "/auth/email/change/request", "/auth/email/change/confirm"]) {
    const response = await call(path, { method: "POST", headers: { Authorization: "Bearer " + ghost, "Content-Type": "application/json" }, body: "{}" });
    if (response.status !== 401) throw new Error(path + " status " + response.status);
  }
  const invalid = await call("/auth/password/reset/request", { method: "POST", headers: { Authorization: "Bearer " + ghost, "Content-Type": "application/json" }, body: JSON.stringify({ email: "bad" }) });
  if (invalid.status !== 400) throw new Error("reset request status " + invalid.status);
});

Deno.test("personal recommendations require session", async () => {
  store.clear();
  const anonymous = await call("/recommendations?user=usr-b");
  if (anonymous.status !== 401) throw new Error("anonymous status " + anonymous.status);
  const token = await tokenFor("usr-a", "a@test.org");
  const response = await call("/recommendations?user=usr-b", { headers: { Authorization: "Bearer " + token } });
  if (response.status !== 200) throw new Error("authorized status " + response.status);
});
