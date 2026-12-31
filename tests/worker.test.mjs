const slash = String.fromCharCode(47);
const origin = "https:" + slash + slash + "source.villife.org";
const timeoutMs = 12000;
const progressiveId = "sc:255769483";
const hlsId = "sc:2398021050";
const failures = [];
let passed = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function equals(actual, expected, label) {
  assert(actual === expected, label + ": expected " + expected + ", got " + actual);
}

function matches(value, pattern, label) {
  assert(typeof value === "string" && pattern.test(value), label + ": got " + value);
}

async function bounded(fn, limit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), limit || timeoutMs);
  try {
    return await fn(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

async function prefix(response, max) {
  if (!response.body) return new Uint8Array(0);
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (total < max) {
      const part = await reader.read();
      if (part.done) break;
      chunks.push(part.value);
      total += part.value.byteLength;
    }
  } finally {
    try { await reader.cancel(); } catch (error) {}
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

function looksLikeMpeg(bytes) {
  return (bytes.length >= 3 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) ||
    (bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0);
}

function httpsUrl(host, pathname) {
  return "https:" + slash + slash + host + pathname;
}

async function resolvedProtocol(id) {
  const response = await fetch(origin + "/v1/stream/resolve?id=" + encodeURIComponent(id));
  if (!response.ok) throw new Error("resolve failed");
  const data = await response.json();
  if (!data.ok || !data.protocol) throw new Error("resolve missing protocol");
  return data.protocol;
}

async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log("PASS " + name);
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    failures.push(name + ": " + message);
    console.log("FAIL " + name + ": " + message);
  }
}

async function main() {
  await test("search returns JSON array and respects limit=3", () => bounded(async signal => {
    const response = await fetch(origin + "/search?q=test&limit=3", { signal });
    equals(response.status, 200, "search status");
    const data = await response.json();
    assert(Array.isArray(data), "search body is a JSON array");
    assert(data.length > 0 && data.length <= 3, "search count within limit: got " + data.length);
  }));

  await test("stream auto matches resolved protocol", () => bounded(async signal => {
    const protocol = await resolvedProtocol(progressiveId);
    const response = await fetch(origin + "/stream?id=" + progressiveId, { signal });
    equals(response.status, 200, "stream auto status");
    const type = response.headers.get("content-type") || "";
    if (protocol === "progressive") matches(type, /audio\/mpeg/i, "stream auto content-type");
    else matches(type, /application\/vnd\.apple\.mpegurl/i, "stream auto content-type");
  }));

  await test("stream with protocol=progressive returns audio or playlist", () => bounded(async signal => {
    const response = await fetch(origin + "/stream?id=" + progressiveId + "&protocol=progressive", { signal });
    equals(response.status, 200, "stream progressive status");
    const type = response.headers.get("content-type") || "";
    assert(/audio\/mpeg/i.test(type) || /application\/vnd\.apple\.mpegurl/i.test(type), "stream progressive content-type");
  }));

  await test("stream for HLS-only id returns application/vnd.apple.mpegurl", () => bounded(async signal => {
    const response = await fetch(origin + "/stream?id=" + hlsId, { signal });
    equals(response.status, 200, "stream hls status");
    matches(response.headers.get("content-type"), /application\/vnd\.apple\.mpegurl/i, "stream hls content-type");
  }));

  await test("stream without Range returns 200 and payload", () => bounded(async signal => {
    const response = await fetch(origin + "/stream?id=" + progressiveId, { signal });
    equals(response.status, 200, "no-range status");
    const type = response.headers.get("content-type") || "";
    const bytes = await prefix(response, 64);
    assert(bytes.length > 0, "no-range payload is non-empty");
    if (/audio\/mpeg/i.test(type)) assert(looksLikeMpeg(bytes), "no-range bytes have MPEG sync");
    else matches(type, /application\/vnd\.apple\.mpegurl/i, "no-range content-type");
  }));

  await test("Range bytes=0-1023 returns 206 with 1024 bytes", () => bounded(async signal => {
    if (await resolvedProtocol(progressiveId) !== "progressive") return;
    const response = await fetch(origin + "/stream?id=" + progressiveId, {
      signal,
      headers: { Range: "bytes=0-1023" }
    });
    equals(response.status, 206, "range status");
    equals(response.headers.get("content-length"), "1024", "range content-length");
    matches(response.headers.get("content-range"), /^bytes 0-1023\/\d+$/, "range content-range");
    const bytes = await prefix(response, 2048);
    equals(bytes.length, 1024, "range byte count");
  }));

  await test("Range bytes=999999999- returns 416 with unsatisfied Content-Range", () => bounded(async signal => {
    if (await resolvedProtocol(progressiveId) !== "progressive") return;
    const response = await fetch(origin + "/stream?id=" + progressiveId, {
      signal,
      headers: { Range: "bytes=999999999-" }
    });
    equals(response.status, 416, "bad range status");
    matches(response.headers.get("content-range"), /^bytes \*\/\d+$/, "bad range content-range");
  }));

  await test("expired signed HLS URL recovers to mpegurl and never audio/mpeg", () => bounded(async signal => {
    const stream = await fetch(origin + "/stream?id=" + hlsId, { signal });
    equals(stream.status, 200, "hls stream status");
    const playlist = await stream.text();
    const found = /hls\?url=([^\s]+)/.exec(playlist);
    assert(!!found, "master url found in stream playlist");
    const master = decodeURIComponent(found[1]);
    const expired = master + (master.indexOf("?") >= 0 ? "&expires=1" : "?expires=1");
    const response = await fetch(origin + "/hls?url=" + encodeURIComponent(expired), { signal });
    equals(response.status, 200, "expired hls status");
    const type = response.headers.get("content-type") || "";
    assert(!/audio\/mpeg/i.test(type), "expired hls never returns audio/mpeg");
    matches(type, /application\/vnd\.apple\.mpegurl/i, "expired hls content-type");
    const body = await response.text();
    assert(body.includes("EXTM3U"), "recovered playlist body");
  }));

  await test("invalid host in hls url returns 403", () => bounded(async signal => {
    const target = httpsUrl("invalid.example.test", "/master.m3u8");
    const response = await fetch(origin + "/hls?url=" + encodeURIComponent(target), { signal });
    equals(response.status, 403, "invalid host status");
  }));

  await test("warm returns JSON with boolean ready", () => bounded(async signal => {
    const response = await fetch(origin + "/warm?id=" + progressiveId, { signal });
    equals(response.status, 200, "warm status");
    const data = await response.json();
    assert(data && typeof data === "object", "warm body is a JSON object");
    assert(typeof data.ready === "boolean", "warm ready is a boolean");
  }));

  await test("v1 stream status returns ok", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/status", { signal });
    equals(response.status, 200, "v1 status");
    const data = await response.json();
    equals(data.ok, true, "v1 status ok");
  }));

  await test("v1 resolve returns stream metadata", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/resolve?id=" + progressiveId, { signal });
    equals(response.status, 200, "v1 resolve status");
    const data = await response.json();
    equals(data.ok, true, "v1 resolve ok");
    equals(data.track_id, progressiveId, "v1 resolve track id");
    assert(data.protocol === "progressive" || data.protocol === "hls", "v1 resolve protocol");
    assert(data.endpoints && data.endpoints.stream, "v1 resolve endpoints");
  }));

  await test("v1 stream matches resolved protocol", () => bounded(async signal => {
    const protocol = await resolvedProtocol(progressiveId);
    const response = await fetch(origin + "/v1/stream/" + progressiveId.slice(3), { signal });
    equals(response.status, 200, "v1 stream status");
    const type = response.headers.get("content-type") || "";
    if (protocol === "progressive") matches(type, /audio\/mpeg/i, "v1 stream content-type");
    else matches(type, /application\/vnd\.apple\.mpegurl/i, "v1 stream content-type");
  }));

  await test("v1 progressive stream supports range", () => bounded(async signal => {
    if (await resolvedProtocol(progressiveId) !== "progressive") return;
    const response = await fetch(origin + "/v1/stream/" + progressiveId.slice(3), {
      signal,
      headers: { Range: "bytes=0-1023" }
    });
    equals(response.status, 206, "v1 range status");
    equals(response.headers.get("content-length"), "1024", "v1 range content-length");
    matches(response.headers.get("content-range"), /^bytes 0-1023\/\d+$/, "v1 range content-range");
    const bytes = await prefix(response, 2048);
    equals(bytes.length, 1024, "v1 range byte count");
  }));

  await test("v1 hls segment loads through proxy", () => bounded(async signal => {
    if (await resolvedProtocol(hlsId) !== "hls") return;
    const master = await fetch(origin + "/v1/stream/" + hlsId.slice(3), { signal });
    equals(master.status, 200, "v1 hls master status");
    const playlist = await master.text();
    const found = /hls\?url=([^\s]+)/.exec(playlist);
    assert(!!found, "v1 hls master url found");
    const media = await fetch(origin + "/hls?url=" + found[1], { signal });
    equals(media.status, 200, "v1 hls media status");
    const body = await media.text();
    assert(body.includes("EXTM3U"), "v1 hls media playlist body");
  }));

  await test("v1 expired url recovers", () => bounded(async signal => {
    const stream = await fetch(origin + "/v1/stream/" + hlsId.slice(3), { signal });
    const playlist = await stream.text();
    const found = /hls\?url=([^\s]+)/.exec(playlist);
    assert(!!found, "v1 master url found");
    const master = decodeURIComponent(found[1]);
    const expired = master + (master.indexOf("?") >= 0 ? "&expires=1" : "?expires=1");
    const response = await fetch(origin + "/hls?url=" + encodeURIComponent(expired), { signal });
    equals(response.status, 200, "v1 expired recovery status");
    const type = response.headers.get("content-type") || "";
    matches(type, /application\/vnd\.apple\.mpegurl/i, "v1 expired recovery type");
  }));

  await test("v1 refresh returns ok", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/" + progressiveId.slice(3) + "/refresh", { signal });
    equals(response.status, 200, "v1 refresh status");
    const data = await response.json();
    equals(data.ok, true, "v1 refresh ok");
    equals(data.refreshed, true, "v1 refresh flag");
  }));

  await test("v1 warm returns ok and boolean ready", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/warm?id=" + progressiveId, { signal });
    equals(response.status, 200, "v1 warm status");
    const data = await response.json();
    equals(data.ok, true, "v1 warm ok");
    equals(typeof data.ready, "boolean", "v1 warm ready type");
  }));

  await test("v1 resolve returns hls protocol for hls-only track", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/resolve?id=" + hlsId, { signal });
    equals(response.status, 200, "v1 hls resolve status");
    const data = await response.json();
    equals(data.ok, true, "v1 hls resolve ok");
    equals(data.protocol, "hls", "v1 hls resolve protocol");
  }));

  await test("v1 invalid protocol returns controlled error", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/" + progressiveId.slice(3) + "?protocol=invalid", { signal });
    equals(response.status, 400, "v1 invalid protocol status");
    const data = await response.json();
    equals(data.ok, false, "v1 invalid protocol ok flag");
    equals(data.error.code, "UNSUPPORTED_FORMAT", "v1 invalid protocol code");
  }));

  await test("v1 unavailable track returns controlled error", () => bounded(async signal => {
    const response = await fetch(origin + "/v1/stream/resolve?id=sc%3A999999999999", { signal });
    equals(response.status, 502, "v1 unavailable status");
    const data = await response.json();
    equals(data.ok, false, "v1 unavailable ok flag");
    assert(data.error && typeof data.error.code === "string", "v1 unavailable error code");
  }));

  await test("playlist returns tracks", () => bounded(async signal => {
    const response = await fetch(origin + "/playlist?id=sc-set%3A352480527", { signal });
    equals(response.status, 200, "playlist status");
    const data = await response.json();
    assert(data && Array.isArray(data.tracks), "playlist tracks array");
  }));

  await test("lyrics returns controlled result", () => bounded(async signal => {
    const response = await fetch(origin + "/lyrics?track_name=bohemian%20rhapsody&artist_name=queen", { signal });
    equals(response.status, 200, "lyrics status");
    const data = await response.json();
    equals(typeof data.found, "boolean", "lyrics found type");
    assert(typeof data.source === "string", "lyrics source");
  }, 30000));

  await test("spotify track returns metadata object", () => bounded(async signal => {
    const response = await fetch(origin + "/spotify/track?id=4uLU6hMCjMI75M1A2tKUQC", { signal });
    equals(response.status, 200, "spotify status");
    const data = await response.json();
    assert(data && data.id === "spotify:4uLU6hMCjMI75M1A2tKUQC", "spotify id");
    assert(Array.isArray(data.tracks), "spotify tracks array");
  }));

  await test("artist by id returns artist and tracks", () => bounded(async signal => {
    const found = await fetch(origin + "/artist?name=3g0th2002", { signal });
    equals(found.status, 200, "artist search status");
    const list = await found.json();
    assert(Array.isArray(list) && list.length > 0, "artist search results");
    const response = await fetch(origin + "/artist?id=" + encodeURIComponent(list[0].id), { signal });
    equals(response.status, 200, "artist detail status");
    const data = await response.json();
    assert(data.artist && Array.isArray(data.tracks), "artist detail shape");
    assert(data.artist.name.length > 0, "artist name");
  }));

  await test("debug without key returns 404", () => bounded(async signal => {
    const response = await fetch(origin + "/debug", { signal });
    equals(response.status, 404, "debug status");
  }));
}

main().then(() => {
  console.log(passed + " passed, " + failures.length + " failed");
  if (failures.length) process.exitCode = 1;
}).catch(error => {
  console.log("FATAL " + (error && error.message ? error.message : String(error)));
  process.exitCode = 1;
});
