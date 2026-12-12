const cors = {
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Key, X-Studio-Key, X-CSRF-Token",
  "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
  "Access-Control-Allow-Credentials": "true",
  "X-Villife-Catalog": "1"
};

const allowedOrigins = [
  "https://villife.org",
  "https://www.villife.org",
  "https://web.villife.org",
  "https://status.villife.org",
  "https://docs.villife.org",
  "https://cdn.villife.org",
  "https://api.villife.org",
  "https://source.villife.org",
  "https://villife-catalog.telesamafia.workers.dev",
  "https://villife-search.telesamafia.workers.dev",
  "https://villife.org",
  "https://web.villife.org",
  "http://localhost:5173",
  "http://127.0.0.1:8080"
];
const WORKSHOP_KINDS = ["preset", "background", "eq"];
const WORKSHOP_MAX_PAYLOAD = 900000;
const WORKSHOP_MAX_PREVIEW = 60000;
const statuses = ["draft", "pending review", "approved", "published", "rejected"];

function securityHeaders() {
  return {
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  };
}

function allowedOrigin(request) {
  const origin = request && request.headers ? request.headers.get("Origin") : null;
  if (!origin) return null;
  if (allowedOrigins.includes(origin)) return origin;
  try {
    const parsed = new URL(origin);
    if ((parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") && (parsed.protocol === "http:" || parsed.protocol === "https:")) return origin;
  } catch {}
  return null;
}

function responseHeaders(request) {
  const result = Object.assign({}, cors, securityHeaders());
  const origin = allowedOrigin(request);
  if (origin) {
    result["Access-Control-Allow-Origin"] = origin;
    result["Vary"] = "Origin";
  }
  return result;
}

function json(value, status, request) {
  return new Response(JSON.stringify(value), {
    status: status || 200,
    headers: Object.assign(responseHeaders(request), { "Content-Type": "application/json; charset=utf-8" })
  });
}

async function rateLimit(request, env, scope, limit) {
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
  const key = scope + ":" + ip;
  const now = Date.now();
  const row = await one(env, "SELECT count, start FROM rate_limits WHERE key = ?", [key]);
  if (!row || now - Number(row.start) > 60000) {
    await env.DB.prepare("INSERT INTO rate_limits (key, count, start) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = 1, start = excluded.start").bind(key, now).run();
    return false;
  }
  const count = Number(row.count) + 1;
  await env.DB.prepare("UPDATE rate_limits SET count = ? WHERE key = ?").bind(count, key).run();
  return count > limit;
}

function cookieToken(request, name) {
  const value = request.headers.get("Cookie") || "";
  for (const part of value.split(";")) {
    const pair = part.trim().split("=");
    if (pair[0] === name) return decodeURIComponent(pair.slice(1).join("="));
  }
  return null;
}

function sessionOptions(maxAge) {
  return "Path=/; Max-Age=" + maxAge + "; Secure; HttpOnly; SameSite=None";
}

function base32Decode(value) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const character of String(value || "").toUpperCase().replace(/=+$/, "")) {
    const index = alphabet.indexOf(character);
    if (index < 0) continue;
    bits += index.toString(2).padStart(5, "0");
  }
  const bytes = [];
  for (let index = 0; index + 8 <= bits.length; index += 8) bytes.push(parseInt(bits.slice(index, index + 8), 2));
  return new Uint8Array(bytes);
}

async function totpCode(secret, counter) {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setUint32(0, Math.floor(counter / 0x100000000));
  view.setUint32(4, counter >>> 0);
  const key = await crypto.subtle.importKey("raw", base32Decode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, buffer));
  const offset = signature[signature.length - 1] & 0x0f;
  const value = ((signature[offset] & 0x7f) << 24 | signature[offset + 1] << 16 | signature[offset + 2] << 8 | signature[offset + 3]) % 1000000;
  return String(value).padStart(6, "0");
}

async function verifyTotp(secret, code) {
  if (!secret || !code) return false;
  const step = Math.floor(Date.now() / 30000);
  for (let delta = -1; delta <= 1; delta++) {
    if (await totpCode(secret, step + delta) === String(code).trim()) return true;
  }
  return false;
}

async function isAdmin(request, env) {
  if (!env.ADMIN_SECRET || request.headers.get("X-Admin-Key") !== env.ADMIN_SECRET) return false;
  if (env.ADMIN_TOTP) {
    const code = request.headers.get("X-Admin-Code") || "";
    if (!(await verifyTotp(env.ADMIN_TOTP, code))) return false;
  }
  return true;
}

async function currentUser(request, env) {
  if (!env.AUTH_SECRET) return null;
  const header = request.headers.get("Authorization") || "";
  const token = header ? header.replace(/^Bearer\s+/i, "") : cookieToken(request, "session");
  const payload = await readToken(token, env.AUTH_SECRET);
  if (!payload) return null;
  const user = await one(env, "SELECT id, email, display_name, role, token_version FROM users WHERE id = ?", [payload.sub]);
  if (!user || Number(user.token_version) !== Number(payload.ver || 0)) return null;
  return user;
}

async function studioUser(request, env) {
  if (env.STUDIO_SECRET && request.headers.get("X-Studio-Key") === env.STUDIO_SECRET) return { id: "*", admin: true };
  const user = await currentUser(request, env);
  if (!user || ["artist", "moderator", "admin"].indexOf(String(user.role || "")) < 0) return null;
  return { id: user.id, admin: String(user.role) === "admin" };
}

async function hasStudioAccess(request, env) {
  return !!(await studioUser(request, env));
}

function pagination(url) {
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 24));
  const offset = Math.max(0, Number(url.searchParams.get("offset")) || 0);
  return { limit, offset };
}

function phrase(value) {
  return "%" + String(value || "").replace(/[%"_]/g, "") + "%";
}

function sortOrder(url, allowed, fallback, prefix) {
  const field = String(url.searchParams.get("sort") || "");
  const direction = String(url.searchParams.get("order") || "").toLowerCase() === "desc" ? "DESC" : "ASC";
  const chosen = allowed.includes(field) ? field : fallback;
  return (prefix ? prefix + "." + chosen : chosen) + " " + direction;
}

function toHex(bytes) {
  return Array.from(new Uint8Array(bytes)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function randomHex(length) {
  return toHex(crypto.getRandomValues(new Uint8Array(length)));
}

async function hashValue(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value)));
  return toHex(digest);
}

function sniffType(buffer) {
  const b = new Uint8Array(buffer);
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b.length >= 3 && b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) return "audio/mpeg";
  if (b.length >= 4 && b[0] === 0x4f && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53) return "audio/ogg";
  if (b.length >= 4 && b[0] === 0x66 && b[1] === 0x4c && b[2] === 0x61 && b[3] === 0x43) return "audio/flac";
  if (b.length >= 12 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return "audio/mp4";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x41 && b[10] === 0x56 && b[11] === 0x45) return "audio/wav";
  return null;
}

const typeExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "audio/mpeg": "mp3",
  "audio/ogg": "ogg",
  "audio/flac": "flac",
  "audio/mp4": "m4a",
  "audio/wav": "wav"
};

async function smtpSend(env, to, subject, text) {
  const { connect } = await import("cloudflare:sockets");
  const socket = connect("smtp.gmail.com:465", { secureTransport: "on" });
  const writer = socket.writable.getWriter();
  const reader = socket.readable.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const readResponse = async () => {
    let buffer = "";
    while (true) {
      if (buffer.endsWith("\r\n")) {
        const lines = buffer.trimEnd().split("\r\n");
        if (/^\d{3} /.test(lines[lines.length - 1])) return buffer;
      }
      const result = await reader.read();
      if (result.done) break;
      buffer += decoder.decode(result.value, { stream: true });
    }
    return buffer;
  };
  const command = async line => {
    await writer.write(encoder.encode(line + "\r\n"));
    const reply = await readResponse();
    const status = reply.slice(0, 3);

    if (!/^\d{3} /.test(status)) console.error("smtp unexpected reply", line.split(" ")[0], reply.slice(0, 200));
    return reply;
  };
  try {
    let reply = await readResponse();
    if (!reply.startsWith("220")) return false;
    reply = await command("EHLO villife.org");
    if (!reply.includes("250")) return false;
    const auth = btoa("\0" + env.MAIL_USER + "\0" + env.MAIL_PASS);
    reply = await command("AUTH PLAIN " + auth);
    if (!reply.startsWith("235")) return false;
    reply = await command("MAIL FROM:<" + env.MAIL_USER + ">");
    if (!reply.startsWith("250")) return false;
    reply = await command("RCPT TO:<" + to + ">");
    if (!reply.startsWith("250") && !reply.startsWith("251")) return false;
    reply = await command("DATA");
    if (!reply.startsWith("354")) return false;
    const message = [
      "From: Villife <welcome@villife.org>",
      "Reply-To: support@villife.org",
      "To: " + to,
      "Subject: " + subject,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "",
      text,
      "."
    ].join("\r\n") + "\r\n";
    await writer.write(encoder.encode(message));
    reply = await readResponse();
    if (!reply.startsWith("250")) return false;
    await command("QUIT");
    return true;
  } finally {
    writer.releaseLock();
    reader.releaseLock();
    socket.close();
  }
}

function escHtml(value) {
  return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function emailDevice(value) {
  const agent = String(value || "");
  if (/iPad|Tablet/i.test(agent)) return "iPad";
  if (/iPhone/i.test(agent)) return "iPhone";
  if (/Android/i.test(agent)) return /Tablet/i.test(agent) ? "Android tablet" : "Android";
  if (/Macintosh|Mac OS X/i.test(agent)) return "Mac";
  if (/Windows/i.test(agent)) return "Windows";
  if (/Linux/i.test(agent)) return "Linux";
  return "Unknown device";
}

function emailContext(request) {
  const headers = request && request.headers ? request.headers : null;
  const date = new Date(Date.now() + 3 * 3600000);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hour = date.getUTCHours();
  const time = months[date.getUTCMonth()] + " " + date.getUTCDate() + ", " + date.getUTCFullYear() + " " +
    String(hour % 12 || 12).padStart(2, "0") + ":" + String(date.getUTCMinutes()).padStart(2, "0") + " " + (hour >= 12 ? "PM" : "AM") + " MSK";
  const country = headers ? headers.get("CF-IPCountry") || "" : "";
  const city = headers ? headers.get("CF-IPCity") || "" : "";
  return {
    time: time,
    location: city ? city + ", " + country : country || "Unknown location",
    device: emailDevice(headers ? headers.get("User-Agent") : "")
  };
}

function codeEmailHtml(code, purpose, context) {
  const title = purpose === "reset" ? "Villife password reset code" : purpose === "email" ? "Villife email change code" : purpose === "register" ? "Verify your Villife email" : "Villife 6-digit code";
  const action = purpose === "reset" ? "reset your Villife password" : purpose === "email" ? "change your Villife email" : purpose === "register" ? "verify your Villife email" : "sign in to Villife";
  return "<!doctype html><html><body style=\"margin:0;padding:24px 0;background:#0b0b0d;font-family:Arial,Helvetica,sans-serif;color:#ffffff\">" +
    "<div style=\"max-width:620px;margin:0 auto;background:#161619;border-radius:20px;padding:32px;border-top:6px solid #ff3b6b\">" +
    "<div style=\"height:5px;margin:0 0 32px;overflow:hidden;font-size:0;line-height:0\">" +
    "<span style=\"display:inline-block;width:22%;height:5px;background:#ff3b6b\"></span>" +
    "<span style=\"display:inline-block;width:19%;height:5px;background:#00d3e0\"></span>" +
    "<span style=\"display:inline-block;width:26%;height:5px;background:#7b5cff\"></span>" +
    "<span style=\"display:inline-block;width:18%;height:5px;background:#00d3e0\"></span>" +
    "<span style=\"display:inline-block;width:15%;height:5px;background:#ff3b6b\"></span></div>" +
    "<div style=\"font-size:34px;font-weight:700;letter-spacing:-1px;margin-bottom:24px\">" + escHtml(title) + "</div>" +
    "<div style=\"font-size:17px;line-height:1.5\">Use this code to " + escHtml(action) + ".</div>" +
    "<div style=\"font-size:34px;font-weight:700;letter-spacing:8px;margin:28px 0\">" + escHtml(code) + "</div>" +
    "<div style=\"font-size:17px;font-weight:700;margin-bottom:28px\">This code is valid for 10 minutes</div>" +
    "<div style=\"background:#222226;border-radius:14px;padding:18px 20px;font-size:15px;line-height:1.7\">" +
    "<div><b>Time:</b> " + escHtml(context.time) + "</div>" +
    "<div><b>Location:</b> " + escHtml(context.location) + "</div>" +
    "<div><b>Device type:</b> " + escHtml(context.device) + "</div></div>" +
    "<div style=\"font-size:15px;line-height:1.6;margin-top:26px\">Only enter this code in the official Villife app or website. Never share this code with anyone — sharing it may let someone else access your account and personal data.</div>" +
    "<div style=\"font-size:15px;line-height:1.6;margin-top:18px\">If you did not request this code, someone else may be trying to access your account. Consider changing your password immediately.</div>" +
    "<div style=\"font-size:13px;color:#9a9aa3;margin-top:30px\">Villife · villife.org</div></div></body></html>";
}

async function sendEmailCode(env, to, code, purpose, request) {
  const subject = purpose === "reset" ? "Villife password reset code" : purpose === "email" ? "Villife email change code" : purpose === "register" ? "Verify your Villife email" : "Villife login code";
  const text = "Your Villife code is " + code + ". It expires in 10 minutes. Only enter it in the official Villife app or website.";
  if (env.EMAIL_API_URL && env.EMAIL_API_KEY) {
    const response = await fetch(env.EMAIL_API_URL, {
      method: "POST",
      headers: { Authorization: "Bearer " + env.EMAIL_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.EMAIL_FROM || "Villife <welcome@villife.org>",
        to: to,
        subject: subject,
        text: text,
        html: codeEmailHtml(code, purpose, emailContext(request))
      })
    });
    return response.ok;
  }
  if (env.MAIL_USER && env.MAIL_PASS) return smtpSend(env, to, subject, text);
  return false;
}

function welcomeEmailHtml(name) {
  return "<!doctype html><html><body style=\"margin:0;padding:24px 0;background:#0b0b0d;font-family:Arial,Helvetica,sans-serif;color:#ffffff\">" +
    "<div style=\"max-width:620px;margin:0 auto;background:#161619;border-radius:20px;padding:32px;border-top:6px solid #ff3b6b\">" +
    "<div style=\"height:5px;margin:0 0 32px;overflow:hidden;font-size:0;line-height:0\">" +
    "<span style=\"display:inline-block;width:22%;height:5px;background:#ff3b6b\"></span>" +
    "<span style=\"display:inline-block;width:19%;height:5px;background:#00d3e0\"></span>" +
    "<span style=\"display:inline-block;width:26%;height:5px;background:#7b5cff\"></span>" +
    "<span style=\"display:inline-block;width:18%;height:5px;background:#00d3e0\"></span>" +
    "<span style=\"display:inline-block;width:15%;height:5px;background:#ff3b6b\"></span></div>" +
    "<div style=\"font-size:34px;font-weight:700;letter-spacing:-1px;margin-bottom:24px\">Welcome to Villife</div>" +
    "<div style=\"font-size:17px;line-height:1.5;margin-bottom:16px\">Hi " + escHtml(name) + ",</div>" +
    "<div style=\"font-size:17px;line-height:1.6\">Your Villife account is ready. Search for music, save favourites, build playlists and keep your library in sync across web, desktop and iOS.</div>" +
    "<div style=\"margin:28px 0\"><a href=\"https://villife.org/\" style=\"display:inline-block;background:#ff3b6b;color:#ffffff;text-decoration:none;padding:14px 26px;border-radius:10px;font-weight:700\">Open Villife</a></div>" +
    "<div style=\"font-size:15px;line-height:1.6;color:#b9b9c2\">If you did not create this account, you can ignore this email — no action is required.</div>" +
    "<div style=\"font-size:13px;color:#9a9aa3;margin-top:30px\">Villife · villife.org</div></div></body></html>";
}

async function sendWelcomeEmail(env, to, name) {
  if (!env.EMAIL_API_URL || !env.EMAIL_API_KEY) return false;
  const response = await fetch(env.EMAIL_API_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + env.EMAIL_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.WELCOME_FROM || "Villife <welcome@villife.org>",
      to: to,
      subject: "Welcome to Villife",
      text: "Welcome to Villife, " + name + ". Your account is ready: https://villife.org/",
      html: welcomeEmailHtml(name)
    })
  });
  return response.ok;
}

function base64url(bytes) {
  let binary = "";
  new Uint8Array(bytes).forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function unbase64url(value) {
  const padded = String(value).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

async function loadArgon2() {
  try {
    const module = await import("@noble/hashes/argon2");
    return module.argon2id;
  } catch (error) {
    return null;
  }
}

async function pbkdf2(password, salt) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 100000, hash: "SHA-256" }, material, 256);
  return toHex(bits);
}

async function derivePassword(password, salt) {
  const argon2id = await loadArgon2();
  if (!argon2id) return "pbkdf2$" + await pbkdf2(password, salt);
  const bytes = argon2id(new TextEncoder().encode(password), new TextEncoder().encode(salt), { t: 3, m: 19456, p: 4, dkLen: 32 });
  return "argon2id$" + toHex(bytes);
}

async function verifyPassword(password, salt, stored) {
  const value = String(stored || "");
  if (value.startsWith("argon2id$")) {
    const argon2id = await loadArgon2();
    if (!argon2id) return false;
    const bytes = argon2id(new TextEncoder().encode(password), new TextEncoder().encode(salt), { t: 3, m: 19456, p: 4, dkLen: 32 });
    return "argon2id$" + toHex(bytes) === value;
  }
  if (value.startsWith("pbkdf2$")) return "pbkdf2$" + await pbkdf2(password, salt) === value;
  return await pbkdf2(password, salt) === value;
}

async function authKey(secret) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function makeToken(payload, secret) {
  const body = base64url(new TextEncoder().encode(JSON.stringify(payload)));
  const signature = base64url(await crypto.subtle.sign("HMAC", await authKey(secret), new TextEncoder().encode(body)));
  return body + "." + signature;
}

async function readToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const valid = await crypto.subtle.verify("HMAC", await authKey(secret), unbase64url(parts[1]), new TextEncoder().encode(parts[0]));
  if (!valid) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(unbase64url(parts[0])));
    if (!payload || !payload.sub || !payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch (error) {
    return null;
  }
}

async function all(env, sql, params) {
  const statement = env.DB.prepare(sql);
  const result = await (params && params.length ? statement.bind(...params) : statement).all();
  return Array.isArray(result && result.results) ? result.results : [];
}

async function one(env, sql, params) {
  const statement = env.DB.prepare(sql);
  const result = await (params && params.length ? statement.bind(...params) : statement).first();
  return result || null;
}

function publishedTrack(sqlAlias) {
  return "EXISTS (SELECT 1 FROM releases r WHERE (r.track_id = " + sqlAlias + ".id OR r.album_id = " + sqlAlias + ".album_id) AND r.status = 'published')";
}

const MS_CONSUMER_TENANT = "9188040d-6c67-4c5b-b112-36a304b66dad";

async function verifyMsToken(idToken, env) {
  const tenant = env && env.MS_TENANT_ID;
  const client = env && env.MS_CLIENT_ID;
  if (!tenant || !client) return null;
  try {
    const parts = String(idToken || "").split(".");
    if (parts.length !== 3) return null;
    const header = JSON.parse(new TextDecoder().decode(unbase64url(parts[0])));
    const claims = JSON.parse(new TextDecoder().decode(unbase64url(parts[1])));
    if (header.alg !== "RS256" || !header.kid) return null;
    if (claims.aud !== client) return null;
    if (!claims.tid || (claims.tid !== tenant && claims.tid !== MS_CONSUMER_TENANT)) return null;
    if (claims.iss !== "https://login.microsoftonline.com/" + claims.tid + "/v2.0") return null;
    if (!claims.exp || Number(claims.exp) * 1000 < Date.now()) return null;
    if (claims.nbf && Number(claims.nbf) * 1000 > Date.now()) return null;
    const keys = await fetch("https://login.microsoftonline.com/" + claims.tid + "/discovery/v2.0/keys");
    if (!keys.ok) return null;
    const jwks = await keys.json();
    const jwk = (jwks.keys || []).find(item => item.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, unbase64url(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
    return valid ? claims : null;
  } catch (error) {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const reply = (value, status) => json(value, status, request);
    if (request.method === "OPTIONS") return new Response(null, { headers: responseHeaders(request) });
    const url = new URL(request.url);
    const path = url.pathname;
    const page = pagination(url);
    const q = url.searchParams.get("q") || "";

    const mutating = ["POST", "PUT", "PATCH", "DELETE"].includes(request.method);
    const browserRequest = !!(request.headers.get("Origin") || cookieToken(request, "session"));
    const hasApiKey = !!(request.headers.get("X-Admin-Key") || request.headers.get("X-Studio-Key") || /^Bearer\s+/i.test(request.headers.get("Authorization") || ""));
    if (mutating && browserRequest && !hasApiKey && path !== "/auth/csrf") {
      const csrfToken = request.headers.get("X-CSRF-Token");
      const csrfCookie = cookieToken(request, "csrf");
      if (!csrfToken || !csrfCookie || csrfToken !== csrfCookie) return reply({ error: "invalid csrf token" }, 403);
    }
    if (await rateLimit(request, env, path, path.startsWith("/auth/") ? 30 : 60)) return reply({ error: "too many requests" }, 429);

    if (path === "/auth/csrf" && request.method === "GET") {
      const token = randomHex(24);
      const response = reply({ token });
      response.headers.set("Set-Cookie", "csrf=" + token + "; Path=/; Max-Age=86400; Secure; SameSite=None");
      return response;
    }

    if (path === "/auth/logout" && request.method === "POST") {
      const header = request.headers.get("Authorization") || "";
      const token = header ? header.replace(/^Bearer\s+/i, "") : cookieToken(request, "session");
      const payload = await readToken(token, env.AUTH_SECRET);
      if (payload && payload.sub) await env.DB.prepare("UPDATE users SET token_version = token_version + 1 WHERE id = ?").bind(payload.sub).run();
      const response = reply({ signedOut: true });
      response.headers.append("Set-Cookie", "session=; " + sessionOptions(0));
      response.headers.append("Set-Cookie", "csrf=; Path=/; Max-Age=0; Secure; SameSite=None");
      return response;
    }

    if (path === "/health") return reply({ ready: true, r2: !!(env && env.MEDIA), db: !!(env && env.DB) });

    if (path === "/auth/config" && request.method === "GET") {
      return reply({ clientId: env.MS_CLIENT_ID || "", tenant: env.MS_TENANT_ID || "" });
    }

    if (path === "/auth/register" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      const password = String(body && body.password || "");
      const displayName = String(body && body.displayName || "").trim().slice(0, 80);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 128) return reply({ error: "invalid credentials" }, 400);
      const existing = await one(env, "SELECT id FROM users WHERE email = ?", [email]);
      if (existing) return reply({ error: "email already registered" }, 409);
      const id = "usr-" + crypto.randomUUID();
      const salt = randomHex(16);
      const hash = await derivePassword(password, salt);
      await env.DB.prepare("INSERT INTO users (id, email, display_name, password_hash, salt, email_verified) VALUES (?, ?, ?, ?, ?, 0)").bind(id, email, displayName, hash, salt).run();
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
      await env.DB.prepare("INSERT INTO email_codes (email, hash, expires) VALUES (?, ?, ?) ON CONFLICT(email) DO UPDATE SET hash = excluded.hash, expires = excluded.expires").bind(email, await hashValue(code), Date.now() + 600000).run();
      const sent = await sendEmailCode(env, email, code, "register", request);
      return reply({ id, email, displayName, needsVerification: true, sent: sent });
    }

    if (path === "/auth/login" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      const password = String(body && body.password || "");
      const identity = String(body && body.email || "").trim();
      const user = await one(env, "SELECT id, email, display_name, password_hash, salt, role, token_version, email_verified FROM users WHERE lower(email) = lower(?) OR lower(display_name) = lower(?) OR id = ? ORDER BY CASE WHEN lower(email) = lower(?) THEN 0 ELSE 1 END LIMIT 1", [identity, identity, identity, identity]);
      if (!user || !user.password_hash || !user.salt) return reply({ error: "invalid credentials" }, 401);
      if (!Number(user.email_verified)) return reply({ error: "email not verified", email: user.email }, 403);
      if (!(await verifyPassword(password, String(user.salt), String(user.password_hash)))) return reply({ error: "invalid credentials" }, 401);
      const token = await makeToken({ sub: user.id, email: user.email, ver: Number(user.token_version), exp: Date.now() + 2592000000 }, env.AUTH_SECRET);
      const response = reply({ id: user.id, email: user.email, displayName: user.display_name, role: user.role, token });
      response.headers.set("Set-Cookie", "session=" + encodeURIComponent(token) + "; " + sessionOptions(2592000));
      return response;
    }

    if (path === "/auth/me" && request.method === "GET") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      const header = request.headers.get("Authorization") || "";
      const token = header ? header.replace(/^Bearer\s+/i, "") : cookieToken(request, "session");
      const payload = await readToken(token, env.AUTH_SECRET);
      if (!payload) return reply({ error: "unauthorized" }, 401);
      const user = await one(env, "SELECT id, email, display_name, role, token_version FROM users WHERE id = ?", [payload.sub]);
      if (!user || Number(user.token_version) !== Number(payload.ver || 0)) return reply({ error: "unauthorized" }, 401);
      return reply({ id: user.id, email: user.email, displayName: user.display_name, role: user.role });
    }

    if (path === "/auth/social" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const claims = await verifyMsToken(body && body.idToken, env);
      if (!claims) return reply({ error: "invalid token" }, 401);
      const email = String(claims.email || claims.preferred_username || "").trim().toLowerCase();
      if (!email) return reply({ error: "invalid token" }, 401);
      let user = await one(env, "SELECT id, email, display_name, role, token_version, welcome_sent FROM users WHERE email = ?", [email]);
      if (!user) {
        const id = "usr-" + crypto.randomUUID();
        const displayName = String(claims.name || email.split("@")[0]).slice(0, 80);
        await env.DB.prepare("INSERT INTO users (id, email, display_name, email_verified, welcome_sent) VALUES (?, ?, ?, 1, 0)").bind(id, email, displayName).run();
        user = { id, email, display_name: displayName, role: "user", token_version: 0, welcome_sent: 0 };
      }
      await env.DB.prepare("UPDATE users SET email_verified = 1 WHERE id = ?").bind(user.id).run();
      if (!Number(user.welcome_sent)) {
        if (await sendWelcomeEmail(env, email, user.display_name || email.split("@")[0])) {
          await env.DB.prepare("UPDATE users SET welcome_sent = 1 WHERE id = ?").bind(user.id).run();
        }
      }
      const token = await makeToken({ sub: user.id, email: user.email, ver: Number(user.token_version), exp: Date.now() + 2592000000 }, env.AUTH_SECRET);
      const response = reply({ id: user.id, email: user.email, displayName: user.display_name, role: user.role, token });
      response.headers.set("Set-Cookie", "session=" + encodeURIComponent(token) + "; " + sessionOptions(2592000));
      return response;
    }

    if (path === "/auth/password/reset/request" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: "invalid email" }, 400);
      if (await rateLimit(request, env, "pw-reset:" + email, 3)) return reply({ error: "too many requests" }, 429);
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
      await env.DB.prepare("INSERT INTO password_resets (email, hash, expires) VALUES (?, ?, ?) ON CONFLICT(email) DO UPDATE SET hash = excluded.hash, expires = excluded.expires").bind(email, await hashValue(code), Date.now() + 600000).run();
      return reply({ sent: await sendEmailCode(env, email, code, "reset", request) });
    }

    if (path === "/auth/password/reset/confirm" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      const code = String(body && body.code || "").trim();
      const next = String(body && body.password || "");
      if (next.length < 8 || next.length > 128) return reply({ error: "invalid credentials" }, 400);
      if (await rateLimit(request, env, "pw-confirm:" + email, 5)) return reply({ error: "too many attempts" }, 429);
      const record = await one(env, "SELECT hash, expires FROM password_resets WHERE email = ?", [email]);
      if (!record || Number(record.expires) < Date.now()) return reply({ error: "code expired" }, 410);
      if (await hashValue(code) !== String(record.hash)) return reply({ error: "invalid code" }, 401);
      const user = await one(env, "SELECT id FROM users WHERE email = ?", [email]);
      if (!user) return reply({ error: "not found" }, 404);
      const salt = randomHex(16);
      const hash = await derivePassword(next, salt);
      await env.DB.prepare("UPDATE users SET password_hash = ?, salt = ?, token_version = token_version + 1 WHERE id = ?").bind(hash, salt, user.id).run();
      await env.DB.prepare("DELETE FROM password_resets WHERE email = ?").bind(email).run();
      return reply({ reset: true });
    }

    if (path === "/auth/password/change" && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const current = String(body && body.currentPassword || "");
      const next = String(body && body.newPassword || "");
      if (next.length < 8 || next.length > 128) return reply({ error: "invalid credentials" }, 400);
      const row = await one(env, "SELECT password_hash, salt FROM users WHERE id = ?", [user.id]);
      if (!row || !(await verifyPassword(current, String(row.salt), String(row.password_hash)))) return reply({ error: "invalid credentials" }, 401);
      const salt = randomHex(16);
      const hash = await derivePassword(next, salt);
      await env.DB.prepare("UPDATE users SET password_hash = ?, salt = ?, token_version = token_version + 1 WHERE id = ?").bind(hash, salt, user.id).run();
      const response = reply({ changed: true });
      response.headers.append("Set-Cookie", "session=; " + sessionOptions(0));
      return response;
    }

    if (path === "/auth/email/change/request" && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: "invalid email" }, 400);
      const existing = await one(env, "SELECT id FROM users WHERE email = ?", [email]);
      if (existing && existing.id !== user.id) return reply({ error: "email already registered" }, 409);
      if (await rateLimit(request, env, "email-change:" + user.id, 3)) return reply({ error: "too many requests" }, 429);
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
      await env.DB.prepare("INSERT INTO email_changes (user_id, email, hash, expires) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET email = excluded.email, hash = excluded.hash, expires = excluded.expires").bind(user.id, email, await hashValue(code), Date.now() + 600000).run();
      return reply({ sent: await sendEmailCode(env, email, code, "email", request) });
    }

    if (path === "/auth/email/change/confirm" && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const code = String(body && body.code || "").trim();
      if (await rateLimit(request, env, "email-change-verify:" + user.id, 5)) return reply({ error: "too many attempts" }, 429);
      const record = await one(env, "SELECT email, hash, expires FROM email_changes WHERE user_id = ?", [user.id]);
      if (!record || Number(record.expires) < Date.now()) return reply({ error: "code expired" }, 410);
      if (await hashValue(code) !== String(record.hash)) return reply({ error: "invalid code" }, 401);
      const existing = await one(env, "SELECT id FROM users WHERE email = ?", [record.email]);
      if (existing && existing.id !== user.id) return reply({ error: "email already registered" }, 409);
      await env.DB.prepare("UPDATE users SET email = ?, email_verified = 1, token_version = token_version + 1 WHERE id = ?").bind(record.email, user.id).run();
      await env.DB.prepare("DELETE FROM email_changes WHERE user_id = ?").bind(user.id).run();
      return reply({ email: record.email, changed: true });
    }

    if (path === "/auth/email/request" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: "invalid email" }, 400);
      if (await rateLimit(request, env, "email-request:" + email, 3)) return reply({ error: "too many requests" }, 429);
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
      const hash = await hashValue(code);
      const expires = Date.now() + 600000;
      await env.DB.prepare("INSERT INTO email_codes (email, hash, expires) VALUES (?, ?, ?) ON CONFLICT(email) DO UPDATE SET hash = excluded.hash, expires = excluded.expires").bind(email, hash, expires).run();
      const sent = await sendEmailCode(env, email, code, "login", request);
      if (!sent) return reply({ error: "email delivery unavailable" }, 503);
      return reply({ sent: true });
    }

    if (path === "/auth/email/verify" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const email = String(body && body.email || "").trim().toLowerCase();
      const code = String(body && body.code || "").trim();
      if (await rateLimit(request, env, "email-verify:" + email, 5)) return reply({ error: "too many attempts" }, 429);
      const record = await one(env, "SELECT hash, expires FROM email_codes WHERE email = ?", [email]);
      if (!record || Number(record.expires) < Date.now()) return reply({ error: "code expired" }, 410);
      if (await hashValue(code) !== String(record.hash)) return reply({ error: "invalid code" }, 401);
      await env.DB.prepare("DELETE FROM email_codes WHERE email = ?").bind(email).run();
      let user = await one(env, "SELECT id, email, display_name, role, token_version, welcome_sent FROM users WHERE email = ?", [email]);
      if (!user) {
        const id = "usr-" + crypto.randomUUID();
        const displayName = email.split("@")[0];
        await env.DB.prepare("INSERT INTO users (id, email, display_name, email_verified, welcome_sent) VALUES (?, ?, ?, 1, 0)").bind(id, email, displayName).run();
        user = { id, email, display_name: displayName, role: "user", token_version: 0, welcome_sent: 0 };
      }
      await env.DB.prepare("UPDATE users SET email_verified = 1 WHERE id = ?").bind(user.id).run();
      if (!Number(user.welcome_sent)) {
        if (await sendWelcomeEmail(env, email, user.display_name || email.split("@")[0])) {
          await env.DB.prepare("UPDATE users SET welcome_sent = 1 WHERE id = ?").bind(user.id).run();
        }
      }
      const token = await makeToken({ sub: user.id, email: user.email, ver: Number(user.token_version), exp: Date.now() + 2592000000 }, env.AUTH_SECRET);
      const response = reply({ id: user.id, email: user.email, displayName: user.display_name, role: user.role, token });
      response.headers.set("Set-Cookie", "session=" + encodeURIComponent(token) + "; " + sessionOptions(2592000));
      return response;
    }

    if (path === "/auth/qr/create" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        body = {};
      }
      const device = String(body && body.device || "Unknown device").slice(0, 120);
      const id = randomHex(16);
      const now = Date.now();
      await env.DB.prepare("INSERT INTO qr_sessions (id, device, status, created_at, expires) VALUES (?, ?, 'pending', ?, ?)").bind(id, device, now, now + 300000).run();
      return reply({ session: id, device, expires: now + 300000 });
    }

    if (path === "/auth/qr/status" && request.method === "GET") {
      const session = url.searchParams.get("session") || "";
      const row = await one(env, "SELECT status, token, device, expires FROM qr_sessions WHERE id = ?", [session]);
      if (!row) return reply({ error: "not found" }, 404);
      if (Number(row.expires) < Date.now()) return reply({ status: "expired" });
      const result = { status: row.status, device: row.device };
      const response = reply(result);
      if (row.status === "approved" && row.token) {
        response.headers.set("Set-Cookie", "session=" + encodeURIComponent(row.token) + "; " + sessionOptions(2592000));
      }
      return response;
    }

    if (path === "/auth/qr/approve" && request.method === "POST") {
      if (!env.AUTH_SECRET) return reply({ error: "auth unavailable" }, 503);
      const approver = await currentUser(request, env);
      if (!approver) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const session = String(body && body.session || "");
      const decision = String(body && body.decision || "");
      if (decision !== "approve" && decision !== "deny") return reply({ error: "invalid decision" }, 400);
      const row = await one(env, "SELECT expires, status FROM qr_sessions WHERE id = ?", [session]);
      if (!row) return reply({ error: "not found" }, 404);
      if (Number(row.expires) < Date.now() || row.status !== "pending") return reply({ error: "session unavailable" }, 409);
      if (decision === "deny") {
        await env.DB.prepare("UPDATE qr_sessions SET status = 'denied' WHERE id = ? AND status = 'pending'").bind(session).run();
        return reply({ status: "denied" });
      }
      const sessionToken = await makeToken({ sub: approver.id, email: approver.email, ver: Number(approver.token_version), exp: Date.now() + 2592000000 }, env.AUTH_SECRET);
      await env.DB.prepare("UPDATE qr_sessions SET status = 'approved', token = ? WHERE id = ? AND status = 'pending'").bind(sessionToken, session).run();
      return reply({ status: "approved" });
    }

    if (path === "/history" && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const trackId = String(body && body.trackId || "").trim().slice(0, 128);
      if (!trackId) return reply({ error: "missing trackId" }, 400);
      await env.DB.prepare("INSERT INTO listening_history (id, user_id, track_id) VALUES (?, ?, ?)").bind(crypto.randomUUID(), user.id, trackId).run();
      return reply({ recorded: true });
    }

    if (path === "/history" && request.method === "GET") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      const rows = await all(env, "SELECT h.track_id, h.played_at, t.title, t.artwork_url FROM listening_history h LEFT JOIN tracks t ON t.id = h.track_id WHERE h.user_id = ? ORDER BY h.played_at DESC LIMIT ?", [user.id, page.limit]);
      return reply(rows);
    }

    if (path === "/artists" && request.method === "GET") {
      const rows = await all(env, "SELECT id, name, avatar_url FROM artists WHERE name LIKE ? ORDER BY " + sortOrder(url, ["name", "created_at"], "name") + " LIMIT ? OFFSET ?", [phrase(q), page.limit, page.offset]);
      return reply(rows);
    }

    if (path === "/albums" && request.method === "GET") {
      const artist = url.searchParams.get("artist") || "";
      const rows = await all(env, "SELECT a.id, a.title, a.artwork_url, a.release_date, ar.name AS artist FROM albums a JOIN artists ar ON ar.id = a.artist_id WHERE (a.title LIKE ? OR ar.name LIKE ?) AND (? = '' OR ar.id = ?) AND EXISTS (SELECT 1 FROM releases r WHERE r.album_id = a.id AND r.status = 'published') ORDER BY " + sortOrder(url, ["title", "release_date"], "release_date", "a") + " LIMIT ? OFFSET ?", [phrase(q), phrase(q), artist, artist, page.limit, page.offset]);
      return reply(rows);
    }

    if (path === "/tracks" && request.method === "GET") {
      const album = url.searchParams.get("album") || "";
      const artist = url.searchParams.get("artist") || "";
      const rows = await all(env, "SELECT t.id, t.title, t.duration, t.artwork_url, ar.name AS artist, al.title AS album FROM tracks t JOIN artists ar ON ar.id = t.artist_id LEFT JOIN albums al ON al.id = t.album_id WHERE (t.title LIKE ? OR ar.name LIKE ?) AND (? = '' OR t.album_id = ?) AND (? = '' OR t.artist_id = ?) AND " + publishedTrack("t") + " ORDER BY " + sortOrder(url, ["title", "duration"], "title", "t") + " LIMIT ? OFFSET ?", [phrase(q), phrase(q), album, album, artist, artist, page.limit, page.offset]);
      return reply(rows);
    }

    if (path.startsWith("/tracks/") && request.method === "GET") {
      const id = path.slice("/tracks/".length);
      const row = await one(env, "SELECT t.id, t.title, t.duration, t.artwork_url, ar.name AS artist, al.title AS album FROM tracks t JOIN artists ar ON ar.id = t.artist_id LEFT JOIN albums al ON al.id = t.album_id WHERE t.id = ? AND " + publishedTrack("t"), [id]);
      return row ? reply(row) : reply({ error: "not found" }, 404);
    }

    if (path === "/search" && request.method === "GET") {
      if (!q) return reply({ artists: [], albums: [], tracks: [] });
      const artists = await all(env, "SELECT id, name, avatar_url FROM artists WHERE name LIKE ? LIMIT 8", [phrase(q)]);
      const albums = await all(env, "SELECT a.id, a.title, a.artwork_url FROM albums a WHERE a.title LIKE ? AND EXISTS (SELECT 1 FROM releases r WHERE r.album_id = a.id AND r.status = 'published') LIMIT 8", [phrase(q)]);
      const tracks = await all(env, "SELECT t.id, t.title, t.duration, t.artwork_url FROM tracks t WHERE t.title LIKE ? AND " + publishedTrack("t") + " LIMIT 16", [phrase(q)]);
      return reply({ artists, albums, tracks });
    }

    if (path === "/lyrics/lrclib" && request.method === "GET") {
      const query = new URLSearchParams({
        track_name: url.searchParams.get("track_name") || "",
        artist_name: url.searchParams.get("artist_name") || "",
        duration: url.searchParams.get("duration") || ""
      });
      try {
        const res = await fetch("https://lrclib.net/api/get?" + query.toString(), {
          headers: { "User-Agent": "Villife/1.0", "Accept": "application/json" }
        });
        if (!res.ok) return reply({ error: "lyrics unavailable" }, 502);
        const data = await res.json();
        return reply(data);
      } catch (error) {
        return reply({ error: "lyrics failed" }, 502);
      }
    }
    if (path.startsWith("/lyrics/") && request.method === "GET") {
      const trackId = path.slice("/lyrics/".length);
      const row = await one(env, "SELECT l.language, l.text FROM lyrics l JOIN tracks t ON t.id = l.track_id WHERE l.track_id = ? AND l.status = 'published' AND " + publishedTrack("t"), [trackId]);
      return row ? reply(row) : reply({ error: "not found" }, 404);
    }

    if (path === "/releases" && request.method === "GET") {
      if (!(await isAdmin(request, env))) return reply({ error: "forbidden" }, 403);
      const status = url.searchParams.get("status") || "";
      const rows = await all(env, "SELECT id, album_id, track_id, owner_id, status, reason, territory, license_type, updated_at FROM releases WHERE (? = '' OR status = ?) ORDER BY " + sortOrder(url, ["updated_at", "status"], "updated_at") + " LIMIT ? OFFSET ?", [status, status, page.limit, page.offset]);
      return reply(rows);
    }

    const statusMatch = path.match(/^\/(releases|lyrics)\/([^/]+)\/status$/);
    if (statusMatch && request.method === "POST") {
      if (!(await isAdmin(request, env))) return reply({ error: "forbidden" }, 403);
      const table = statusMatch[1];
      const id = statusMatch[2];
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const status = String(body && body.status || "");
      if (!statuses.includes(status)) return reply({ error: "invalid status" }, 400);
      const existing = await one(env, "SELECT id FROM " + table + " WHERE id = ?", [id]);
      if (!existing) return reply({ error: "not found" }, 404);
      const reason = String(body.reason || "");
      if (table === "releases") await env.DB.prepare("UPDATE releases SET status = ?, reason = ?, updated_at = datetime('now') WHERE id = ?").bind(status, reason, id).run();
      else await env.DB.prepare("UPDATE lyrics SET status = ?, updated_at = datetime('now') WHERE id = ?").bind(status, id).run();
      await env.DB.prepare("INSERT INTO moderation_actions (id, target_type, target_id, action, actor, reason) VALUES (?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), table, id, status, String(body.actor || "admin"), String(body.reason || "")).run();
      return reply({ id, status });
    }

    if (path === "/catalog/import" && request.method === "POST") {
      if (!(await isAdmin(request, env))) return reply({ error: "forbidden" }, 403);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const items = Array.isArray(body) ? body : (body && Array.isArray(body.items) ? body.items : []);
      let imported = 0;
      let skipped = 0;
      const errors = [];
      for (const item of items) {
        const id = String(item && item.id || "").trim();
        const title = String(item && item.title || "").trim();
        const artistId = String(item && item.artistId || "").trim();
        const duration = Math.max(0, Number(item && item.duration) || 0);
        if (!/^[a-zA-Z0-9:_-]{1,128}$/.test(id) || !title || !artistId) {
          errors.push({ id: id || null, error: "invalid metadata" });
          continue;
        }
        const existing = await one(env, "SELECT id FROM tracks WHERE id = ?", [id]);
        if (existing) {
          skipped += 1;
          continue;
        }
        await env.DB.prepare("INSERT INTO tracks (id, album_id, artist_id, title, duration, artwork_url) VALUES (?, ?, ?, ?, ?, ?)").bind(id, String(item.albumId || ""), artistId, title, duration, String(item.artworkUrl || "")).run();
        imported += 1;
      }
      return reply({ imported, skipped, errors });
    }

    if (path === "/catalog/duplicates" && request.method === "GET") {
      if (!(await isAdmin(request, env))) return reply({ error: "forbidden" }, 403);
      const rows = await all(env, "SELECT lower(trim(t.title)) AS title_key, ar.name AS artist, COUNT(*) AS copies, GROUP_CONCAT(t.id) AS ids FROM tracks t JOIN artists ar ON ar.id = t.artist_id GROUP BY title_key, ar.name HAVING copies > 1 ORDER BY copies DESC LIMIT 100");
      return reply(rows);
    }

    if (path === "/analytics" && request.method === "GET") {
      if (!(await isAdmin(request, env))) return reply({ error: "forbidden" }, 403);
      const tables = ["artists", "albums", "tracks", "releases", "lyrics", "rights", "users", "playlists", "listening_history", "moderation_actions"];
      const result = {};
      for (const table of tables) {
        const row = await one(env, "SELECT COUNT(*) AS total FROM " + table);
        result[table] = row ? Number(row.total) : 0;
      }
      return reply(result);
    }

    if (path === "/recommendations" && request.method === "GET") {
      const viewer = await currentUser(request, env);
      if (!viewer) return reply({ error: "unauthorized" }, 401);
      const requested = url.searchParams.get("user") || "";
      const user = requested && (requested === viewer.id || viewer.role === "admin") ? requested : viewer.id;
      const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit")) || 12));
      const rows = await all(env, "SELECT t.id, t.title, t.duration, t.artwork_url, ar.name AS artist, COUNT(h.id) AS score FROM tracks t JOIN artists ar ON ar.id = t.artist_id LEFT JOIN listening_history h ON h.user_id = ? AND h.track_id IN (SELECT id FROM tracks WHERE artist_id = t.artist_id) WHERE t.artist_id IN (SELECT t2.artist_id FROM tracks t2 JOIN listening_history h2 ON h2.track_id = t2.id WHERE h2.user_id = ?) AND t.id NOT IN (SELECT track_id FROM listening_history WHERE user_id = ?) AND " + publishedTrack("t") + " GROUP BY t.id ORDER BY score DESC, t.title LIMIT ?", [user, user, user, limit]);
      return reply(rows);
    }

    const followMatch = path.match(/^\/users\/([^/]+)\/follow$/);
    if (followMatch && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      const artist = followMatch[1];
      if (!artist) return reply({ error: "missing fields" }, 400);
      await env.DB.prepare("INSERT OR IGNORE INTO follows (follower_id, artist_id) VALUES (?, ?)").bind(user.id, artist).run();
      return reply({ followerId: user.id, artistId: artist, following: true });
    }
    if (followMatch && request.method === "DELETE") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      await env.DB.prepare("DELETE FROM follows WHERE follower_id = ? AND artist_id = ?").bind(user.id, followMatch[1]).run();
      return reply({ following: false });
    }

    const followingMatch = path.match(/^\/users\/([^/]+)\/following$/);
    if (followingMatch && request.method === "GET") {
      const user = await currentUser(request, env);
      if (!user || (user.id !== followingMatch[1] && user.role !== "admin")) return reply({ error: "forbidden" }, 403);
      const rows = await all(env, "SELECT artist_id, created_at FROM follows WHERE follower_id = ? ORDER BY created_at DESC LIMIT ?", [followingMatch[1], page.limit]);
      return reply(rows);
    }

    const artistAnalytics = path.match(/^\/analytics\/artist\/([^/]+)$/);
    if (artistAnalytics && request.method === "GET") {
      const id = artistAnalytics[1];
      const plays = await one(env, "SELECT COUNT(*) AS total FROM listening_history h JOIN tracks t ON t.id = h.track_id WHERE t.artist_id = ?", [id]);
      const listeners = await one(env, "SELECT COUNT(DISTINCT h.user_id) AS total FROM listening_history h JOIN tracks t ON t.id = h.track_id WHERE t.artist_id = ?", [id]);
      const tracks = await one(env, "SELECT COUNT(*) AS total FROM tracks WHERE artist_id = ?", [id]);
      return reply({ artistId: id, plays: plays ? Number(plays.total) : 0, listeners: listeners ? Number(listeners.total) : 0, tracks: tracks ? Number(tracks.total) : 0 });
    }

    const offlineMatch = path.match(/^\/offline\/eligible\/([^/]+)$/);
    if (offlineMatch && request.method === "GET") {
      const row = await one(env, "SELECT r.offline_allowed, r.status, r.valid_until FROM releases r WHERE r.track_id = ? ORDER BY r.updated_at DESC LIMIT 1", [offlineMatch[1]]);
      const allowed = !!row && row.status === "published" && Number(row.offline_allowed) === 1 && (!row.valid_until || row.valid_until > new Date().toISOString().slice(0, 10));
      return reply({ trackId: offlineMatch[1], allowed });
    }

    const syncMatch = path.match(/^\/sync\/([^/]+)$/);
    if (syncMatch) {
      const user = await currentUser(request, env);
      const owner = syncMatch[1];
      if (!user || (user.id !== owner && user.role !== "admin")) return reply({ error: "forbidden" }, 403);
      if (request.method === "GET") {
        const row = await one(env, "SELECT data, updated_at FROM sync_state WHERE owner_id = ?", [owner]);
        return row ? reply({ data: JSON.parse(row.data), updatedAt: row.updated_at }) : reply({ data: null });
      }
      if (request.method === "PUT") {
        let body;
        try {
          body = await request.json();
        } catch (error) {
          return reply({ error: "invalid json" }, 400);
        }
        const data = JSON.stringify(body && body.data !== undefined ? body.data : body);
        if (data.length > 1048576) return reply({ error: "too large" }, 400);
        await env.DB.prepare("INSERT INTO sync_state (owner_id, data, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(owner_id) DO UPDATE SET data = excluded.data, updated_at = datetime('now')").bind(owner, data).run();
        return reply({ ownerId: owner, updated: true });
      }
    }

    if (path === "/reports" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const targetType = String(body && body.targetType || "");
      const targetId = String(body && body.targetId || "");
      const reason = String(body && body.reason || "").slice(0, 2000);
      if (!targetType || !targetId || !reason) return reply({ error: "missing fields" }, 400);
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO moderation_actions (id, target_type, target_id, action, actor, reason) VALUES (?, ?, ?, ?, ?, ?)").bind(id, targetType, targetId, "report", "public", reason).run();
      return reply({ id, status: "pending review" });
    }

    if (path.startsWith("/studio/") && request.method === "GET") {
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      if (path === "/studio/releases") {
        const owner = url.searchParams.get("owner") || "";
        if (!studio.admin && owner !== studio.id) return reply({ error: "forbidden" }, 403);
        const rows = await all(env, "SELECT id, album_id, track_id, owner_id, status, reason, updated_at FROM releases WHERE owner_id = ? ORDER BY updated_at DESC LIMIT ? OFFSET ?", [owner, page.limit, page.offset]);
        return reply(rows);
      }
      return reply({ error: "not found" }, 404);
    }

    if (path === "/studio/upload" && request.method === "POST") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      let form; try { form = await request.formData(); } catch (error) { return reply({ error: "invalid form" }, 400); }
      const file = form.get("file");
      if (!file || typeof file === "string") return reply({ error: "no file" }, 400);
      if (file.size > 52428800) return reply({ error: "file too large" }, 400);
      const buffer = await file.arrayBuffer();
      const type = sniffType(buffer);
      if (!type || !type.startsWith("audio/")) return reply({ error: "invalid type" }, 400);
      const key = "audio/" + crypto.randomUUID() + "." + typeExtensions[type];
      const digest = await crypto.subtle.digest("SHA-256", buffer);
      const sha256 = Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
      await env.MEDIA.put(key, buffer, { httpMetadata: { contentType: type }, customMetadata: { studio: "1", sha256: sha256 } });
      return reply({ key, sha256 });
    }

    if (path === "/studio/upload-cover" && request.method === "POST") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      let form; try { form = await request.formData(); } catch (error) { return reply({ error: "invalid form" }, 400); }
      const file = form.get("file");
      if (!file || typeof file === "string") return reply({ error: "no file" }, 400);
      if (file.size > 10485760) return reply({ error: "file too large" }, 400);
      const buffer = await file.arrayBuffer();
      const type = sniffType(buffer);
      if (!type || !type.startsWith("image/")) return reply({ error: "invalid type" }, 400);
      const key = "covers/" + crypto.randomUUID() + "." + typeExtensions[type];
      await env.MEDIA.put(key, buffer, { httpMetadata: { contentType: type }, customMetadata: { studio: "1" } });
      return reply({ key });
    }

    if (path === "/studio/artists" && request.method === "POST") {
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const name = String(body && body.name || "").trim().slice(0, 120);
      if (!name) return reply({ error: "missing name" }, 400);
      const id = "ar-" + crypto.randomUUID();
      await env.DB.prepare("INSERT INTO artists (id, name, owner_id) VALUES (?, ?, ?)").bind(id, name, studio.id).run();
      return reply({ id, name, ownerId: studio.id });
    }

    if (path === "/studio/tracks" && request.method === "POST") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const title = String(body && body.title || "").trim();
      const artistId = String(body && body.artistId || "").trim();
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      const owner = String(body && body.ownerId || "").trim();
      if (!studio.admin && owner !== studio.id) return reply({ error: "forbidden" }, 403);
      const duration = Math.max(0, Number(body && body.duration) || 0);
      const audioKey = String(body && body.audioKey || "").trim();
      if (!title || !artistId || !owner || !/^audio\/[a-f0-9-]+\.[a-z0-9]+$/.test(audioKey)) return reply({ error: "missing fields" }, 400);
      const artist = await one(env, "SELECT id, owner_id FROM artists WHERE id = ?", [artistId]);
      if (!artist) return reply({ error: "unknown artist" }, 404);
      if (!studio.admin) {
        if (artist.owner_id && artist.owner_id !== studio.id) return reply({ error: "artist owned by another account" }, 403);
        if (!artist.owner_id) {
          const linked = await one(env, "SELECT COUNT(*) AS n FROM tracks WHERE artist_id = ?", [artistId]);
          if (linked && Number(linked.n) > 0) return reply({ error: "artist owned by another account" }, 403);
          await env.DB.prepare("UPDATE artists SET owner_id = ? WHERE id = ? AND owner_id IS NULL").bind(studio.id, artistId).run();
        }
      }
      const id = "tr-" + crypto.randomUUID();
      const releaseId = "rel-" + crypto.randomUUID();
      await env.DB.prepare("INSERT INTO tracks (id, artist_id, title, duration, audio_key, artwork_url) VALUES (?, ?, ?, ?, ?, ?)").bind(id, artistId, title, duration, audioKey, String(body.artworkUrl || "")).run();
      await env.DB.prepare("INSERT INTO releases (id, track_id, owner_id, status, territory, license_type) VALUES (?, ?, ?, 'draft', ?, ?)").bind(releaseId, id, owner, String(body.territory || ""), String(body.licenseType || "")).run();
      return reply({ id, releaseId, status: "draft" });
    }

    const trackMatch = path.match(/^\/studio\/tracks\/([^/]+)$/);
    if (trackMatch && request.method === "GET") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      const row = await one(env, "SELECT t.id, t.title, t.duration, t.artwork_url, r.status, r.reason, r.owner_id FROM tracks t JOIN releases r ON r.track_id = t.id WHERE t.id = ?", [trackMatch[1]]);
      if (!row) return reply({ error: "not found" }, 404);
      if (!studio.admin && row.owner_id !== studio.id) return reply({ error: "forbidden" }, 403);
      delete row.owner_id;
      return reply(row);
    }

    const editMatch = path.match(/^\/studio\/tracks\/([^/]+)$/);
    if (editMatch && request.method === "PATCH") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const id = editMatch[1];
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      const release = await one(env, "SELECT status, owner_id FROM releases WHERE track_id = ?", [id]);
      if (!release) return reply({ error: "not found" }, 404);
      if (!studio.admin && release.owner_id !== studio.id) return reply({ error: "forbidden" }, 403);
      if (release.status !== "draft" && release.status !== "rejected") return reply({ error: "not editable" }, 409);
      const title = String(body && body.title || "").trim();
      const duration = Math.max(0, Number(body && body.duration) || 0);
      const artworkUrl = String(body && body.artworkUrl || "").trim();
      await env.DB.prepare("UPDATE tracks SET title = ?, duration = ?, artwork_url = ? WHERE id = ?").bind(title, duration, artworkUrl, id).run();
      if (release.status === "rejected") await env.DB.prepare("UPDATE releases SET status = 'draft', updated_at = datetime('now') WHERE track_id = ?").bind(id).run();
      return reply({ id, title, duration, artworkUrl });
    }

    const submitMatch = path.match(/^\/studio\/releases\/([^/]+)\/submit$/);
    if (submitMatch && request.method === "POST") {
      if (!(await hasStudioAccess(request, env))) return reply({ error: "forbidden" }, 403);
      const studio = await studioUser(request, env);
      if (!studio) return reply({ error: "forbidden" }, 403);
      const release = await one(env, "SELECT id, status, owner_id FROM releases WHERE id = ?", [submitMatch[1]]);
      if (!release) return reply({ error: "not found" }, 404);
      if (!studio.admin && release.owner_id !== studio.id) return reply({ error: "forbidden" }, 403);
      if (release.status !== "draft" && release.status !== "rejected") return reply({ error: "invalid status" }, 400);
      await env.DB.prepare("UPDATE releases SET status = 'pending review', updated_at = datetime('now') WHERE id = ?").bind(release.id).run();
      return reply({ id: release.id, status: "pending review" });
    }

    if (path === "/workshop" && request.method === "GET") {
      const kind = String(url.searchParams.get("kind") || "");
      const order = { popular: "downloads DESC, created_at DESC", new: "created_at DESC", downloads: "downloads DESC" }[url.searchParams.get("sort")] || "downloads DESC, created_at DESC";
      const where = ["status = 'published'"];
      const params = [];
      if (WORKSHOP_KINDS.includes(kind)) { where.push("kind = ?"); params.push(kind); }
      const needle = q.replace(/^#/, "").trim();
      if (needle) { where.push("(title LIKE ? OR author LIKE ? OR tags LIKE ?)"); params.push(phrase(needle), phrase(needle), phrase(needle)); }
      params.push(page.limit, page.offset);
      const rows = await all(env, "SELECT id, kind, title, author, tags, preview, downloads, created_at FROM workshop_items WHERE " + where.join(" AND ") + " ORDER BY " + order + " LIMIT ? OFFSET ?", params);
      return reply(rows);
    }

    if (path === "/workshop" && request.method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      let body;
      try {
        body = await request.json();
      } catch (error) {
        return reply({ error: "invalid json" }, 400);
      }
      const kind = String(body && body.kind || "");
      const title = String(body && body.title || "").trim().slice(0, 60);
      if (!WORKSHOP_KINDS.includes(kind) || !title) return reply({ error: "missing fields" }, 400);
      const payload = JSON.stringify(body.payload || null);
      const preview = String(body.preview || "");
      if (!body.payload || typeof body.payload !== "object") return reply({ error: "missing payload" }, 400);
      if (payload.length > WORKSHOP_MAX_PAYLOAD) return reply({ error: "payload too large" }, 413);
      if (preview && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(preview) || preview.length > WORKSHOP_MAX_PREVIEW)) return reply({ error: "bad preview" }, 400);
      if (/@import|javascript:|expression\s*\(|url\(\s*["']?\s*(https?:|\/\/)/i.test(payload)) return reply({ error: "unsafe content" }, 400);
      const mine = await one(env, "SELECT COUNT(*) AS n FROM workshop_items WHERE user_id = ?", [user.id]);
      if (mine && Number(mine.n) >= 50) return reply({ error: "limit reached" }, 429);
      const tags = String(body.tags || "").split(/[\s,#]+/).filter(Boolean).slice(0, 5).map(tag => tag.slice(0, 20)).join(" ");
      const author = String(user.display_name || String(user.email || "").split("@")[0] || "user").slice(0, 40);
      const id = "ws-" + crypto.randomUUID();
      await env.DB.prepare("INSERT INTO workshop_items (id, user_id, author, kind, title, tags, payload, preview) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(id, user.id, author, kind, title, tags, payload, preview).run();
      return reply({ id, kind, title, author });
    }

    const workshopMatch = path.match(/^\/workshop\/([A-Za-z0-9-]+)(\/install)?$/);
    if (workshopMatch) {
      const id = workshopMatch[1];
      if (workshopMatch[2] && request.method === "POST") {
        const item = await one(env, "SELECT id FROM workshop_items WHERE id = ? AND status = 'published'", [id]);
        if (!item) return reply({ error: "not found" }, 404);
        const user = await currentUser(request, env);
        if (user) {
          const seen = await one(env, "SELECT 1 AS x FROM workshop_installs WHERE item_id = ? AND user_id = ?", [id, user.id]);
          if (seen) return reply({ counted: false });
          await env.DB.prepare("INSERT INTO workshop_installs (item_id, user_id) VALUES (?, ?)").bind(id, user.id).run();
        }
        await env.DB.prepare("UPDATE workshop_items SET downloads = downloads + 1 WHERE id = ?").bind(id).run();
        return reply({ counted: true });
      }
      if (!workshopMatch[2] && request.method === "GET") {
        const row = await one(env, "SELECT id, kind, title, author, tags, payload, preview, downloads, created_at FROM workshop_items WHERE id = ? AND status = 'published'", [id]);
        if (!row) return reply({ error: "not found" }, 404);
        try { row.payload = JSON.parse(row.payload); } catch (error) { row.payload = null; }
        return reply(row);
      }
      if (!workshopMatch[2] && request.method === "DELETE") {
        const user = await currentUser(request, env);
        if (!user) return reply({ error: "unauthorized" }, 401);
        const row = await one(env, "SELECT user_id FROM workshop_items WHERE id = ?", [id]);
        if (!row) return reply({ error: "not found" }, 404);
        if (row.user_id !== user.id && user.role !== "admin") return reply({ error: "forbidden" }, 403);
        await env.DB.prepare("DELETE FROM workshop_items WHERE id = ?").bind(id).run();
        await env.DB.prepare("DELETE FROM workshop_installs WHERE item_id = ?").bind(id).run();
        return reply({ deleted: true });
      }
    }

    if (path === "/workshop/mine" && request.method === "GET") {
      const user = await currentUser(request, env);
      if (!user) return reply({ error: "unauthorized" }, 401);
      return reply(await all(env, "SELECT id, kind, title, author, tags, preview, downloads, created_at FROM workshop_items WHERE user_id = ? ORDER BY created_at DESC LIMIT 50", [user.id]));
    }

    return reply({ error: "not found" }, 404);
  }
};
