let clientId = "";

const headers = {
  "Access-Control-Allow-Headers": "Content-Type, Range",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "X-Villife-Worker": "9"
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
  const result = Object.assign({}, headers, {
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  });
  const origin = allowedOrigin(request);
  if (origin) {
    result["Access-Control-Allow-Origin"] = origin;
    result["Vary"] = "Origin";
  }
  return result;
}

function media(env) {
  return env && env.MEDIA ? env.MEDIA : null;
}

async function cacheKey(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

async function cachedResponse(env, key, request) {
  const bucket = media(env);
  if (!bucket) return null;
  const head = await bucket.head(key);
  if (!head) return null;
  const size = head.size;
  const slice = rangeSlice(request, size);
  const options = slice ? { range: { offset: slice.start, length: slice.end - slice.start + 1 } } : undefined;
  const object = await bucket.get(key, options);
  if (!object) return null;
  const buffer = await object.arrayBuffer();
  const result = Object.assign(responseHeaders(request), {
    "Content-Type": (head.httpMetadata && head.httpMetadata.contentType) || "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Content-Length": String(buffer.byteLength),
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    "X-Villife-Cache": "HIT"
  });
  if (slice) {
    result["Content-Range"] = "bytes " + slice.start + "-" + slice.end + "/" + size;
    return new Response(buffer, { status: 206, headers: result });
  }
  return new Response(buffer, { status: 200, headers: result });
}

async function storeResponse(env, key, bytes, contentType) {
  const bucket = media(env);
  if (!bucket) return;
  await bucket.put(key, bytes, {
    httpMetadata: { contentType: contentType || "application/octet-stream" },
    customMetadata: { cached: "1" }
  });
}

function json(value, status, request) {
  return new Response(JSON.stringify(value), {
    status: status || 200,
    headers: Object.assign(responseHeaders(request), { "Content-Type": "application/json; charset=utf-8" })
  });
}

let clientIdRefresh = null;

async function discoverClientId() {
  const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept-Language": "en-US,en;q=0.9" };
  const page = await fetch("https://soundcloud.com/", { headers });
  const html = await page.text();
  const inline = html.match(/client_id["']?\s*[:=]\s*["']([a-zA-Z0-9]{32})["']/);
  if (inline) return inline[1];
  const scripts = Array.from(html.matchAll(/<script[^>]+src="(https:\/\/a-v2\.sndcdn\.com\/assets\/[^"]+\.js)"/g)).map(item => item[1]).reverse();
  for (const src of scripts.slice(0, 8)) {
    try {
      const script = await (await fetch(src, { headers })).text();
      const found = script.match(/client_id\s*[:=]\s*"([a-zA-Z0-9]{32})"/) || script.match(/[?&,]client_id=([a-zA-Z0-9]{32})/);
      if (found) return found[1];
    } catch {}
  }
  return "";
}

async function refreshClientId() {
  if (!clientIdRefresh) {
    clientIdRefresh = (async () => {
      try {
        const id = await discoverClientId();
        if (id) { clientId = id; return true; }
      } catch (error) {
        console.error("client id refresh failed", error && error.message);
      }
      return false;
    })().finally(() => { clientIdRefresh = null; });
  }
  return clientIdRefresh;
}

async function soundcloud(path, options) {
  if (!clientId) await refreshClientId();
  if (!clientId) return new Response(JSON.stringify({ error: "search unavailable" }), { status: 503 });
  const build = () => "https://api-v2.soundcloud.com/" + path + (path.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
  let response = await fetch(build(), options);
  if (response.status === 401 || response.status === 403) {
    if (await refreshClientId()) response = await fetch(build(), options);
  }
  return response;
}

async function freshTranscoding(numeric, protocol) {
  const response = await soundcloud("tracks/" + numeric);
  if (!response.ok) return null;
  const track = await response.json().catch(() => null);
  const list = (track && track.media && track.media.transcodings) || [];
  const item = list.find(entry => entry && entry.url && String(entry.format && entry.format.protocol || "").toLowerCase() === protocol);
  if (!item) return null;
  return item.url + (item.url.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
}

function artwork(value) {
  const src = String(value || "");
  return src ? src.replace("-large.", "-t500x500.").replace("i1.sndcdn.com", "i2.sndcdn.com") : "";
}

function proxyArt(item, base) {
  ["artwork", "avatar"].forEach(key => {
    if (item[key]) item[key] = base + "/image?url=" + encodeURIComponent(String(item[key]));
  });
  return item;
}

function mapTrack(item) {
  const user = item.user || {};
  const id = item.id || 0;
  const duration = Number(item.full_duration || item.duration || 0);
  return {
    id: "sc:" + id,
    title: item.title || "",
    artist: user.username || "",
    artistId: user.id ? "sc:" + user.id : "",
    avatar: user.avatar_url || "",
    artwork: artwork(item.artwork_url || user.avatar_url),
    duration: Math.round(duration / 1000),
    preview: "",
    stream: "/api/stream?id=" + encodeURIComponent("sc:" + id),
    url: item.permalink_url || "",
    source: "soundcloud"
  };
}

function newYearGreeting(base) {
  const now = new Date();
  const festive = (now.getUTCMonth() === 11 && now.getUTCDate() === 31) ||
    (now.getUTCMonth() === 0 && now.getUTCDate() <= 7);
  if (!festive) return null;
  return proxyArt({
    id: "sc:746705716",
    title: "С Новым годом! 🎄",
    artist: "Руки Вверх",
    artistId: "sc:734655799",
    avatar: "https://i1.sndcdn.com/avatars-000724639930-l7ydae-large.jpg",
    artwork: "https://i2.sndcdn.com/artworks-000671046913-jufgl7-t500x500.jpg",
    duration: 162,
    preview: "",
    stream: "/api/stream?id=" + encodeURIComponent("sc:746705716"),
    url: "https://soundcloud.com/ryki-vverh/s-novym-godom-molodymi",
    source: "soundcloud"
  }, base);
}

function mapPlaylist(item) {
  const user = item.user || {};
  const tracks = Array.isArray(item.tracks) ? item.tracks : [];
  const cover = item.artwork_url || (tracks[0] && tracks[0].artwork_url) || user.avatar_url || "";
  const date = item.release_date || item.created_at || "";
  const album = !!item.is_album || String(item.set_type || "").toLowerCase() === "album";
  return {
    id: "sc-set:" + (item.id || 0),
    title: item.title || "",
    artist: user.username || "",
    artistId: user.id ? "sc:" + user.id : "",
    artwork: artwork(cover),
    trackCount: Number(item.track_count || tracks.length || 0),
    year: date ? String(date).slice(0, 4) : "",
    type: album ? "album" : "playlist"
  };
}

function okResponse(bytes, contentType, cacheControl, request) {
  const extra = cacheControl ? { "Cache-Control": cacheControl } : {};
  return new Response(bytes, {
    status: 200,
    headers: Object.assign(responseHeaders(request), { "Content-Type": contentType || "application/octet-stream" }, extra)
  });
}

function allowedHost(host, suffixes) {
  const value = String(host || "").toLowerCase();
  return suffixes.some(suffix => value === suffix || value.endsWith("." + suffix));
}

function hasTemporaryParams(value) {
  return /[?&](?:expires|signature|policy|key-pair-id|token|sig|auth)=/i.test(String(value || ""));
}

function hlsTarget(value, targetUrl, base) {
  let absolute;
  try {
    absolute = new URL(value, targetUrl).toString();
  } catch (error) {
    return null;
  }
  if (!allowedHost(new URL(absolute).hostname, ["soundcloud.cloud"])) {
    absolute += (absolute.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
  }
  return base + "/hls?url=" + encodeURIComponent(absolute);
}

async function safeFetch(url, init, suffixes) {
  let current = new URL(url);
  for (let hop = 0; hop <= 4; hop++) {
    if (current.protocol !== "https:" || !allowedHost(current.hostname, suffixes)) {
      return new Response(null, { status: 403, statusText: "redirect target not allowed" });
    }
    const response = await fetch(current.toString(), Object.assign({}, init, { redirect: "manual" }));
    if (response.status >= 300 && response.status < 400 && response.headers.get("Location")) {
      try {
        current = new URL(response.headers.get("Location"), current);
      } catch (error) {
        return new Response(null, { status: 502 });
      }
      continue;
    }
    return response;
  }
  return new Response(null, { status: 502, statusText: "too many redirects" });
}

function rangeSlice(request, size) {
  const value = request && request.headers ? request.headers.get("Range") : "";
  const match = /^bytes=(\d*)-(\d*)$/.exec(String(value || "").trim());
  if (!match || (!match[1] && !match[2])) return null;
  let start;
  let end;
  if (!match[1]) {
    const length = Number(match[2]);
    if (!Number.isFinite(length) || length <= 0) return null;
    start = Math.max(0, size - length);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Number(match[2]) : size - 1;
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size || end < start) return null;
  return { start: start, end: Math.min(end, size - 1) };
}

function serveBytes(bytes, contentType, request, extra) {
  const buffer = bytes instanceof ArrayBuffer ? bytes : bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const size = buffer.byteLength;
  const slice = rangeSlice(request, size);
  const result = Object.assign(responseHeaders(request), {
    "Content-Type": contentType || "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Content-Length": slice ? String(slice.end - slice.start + 1) : String(size),
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    "CDN-Cache-Control": "public, max-age=604800"
  }, extra || {});
  if (slice) {
    result["Content-Range"] = "bytes " + slice.start + "-" + slice.end + "/" + size;
    return new Response(buffer.slice(slice.start, slice.end + 1), { status: 206, headers: result });
  }
  return new Response(buffer, { status: 200, headers: result });
}

function passthrough(response, request) {
  const result = new Headers();
  response.headers.forEach((value, name) => result.set(name, value));
  Object.keys(responseHeaders(request)).forEach(name => result.set(name, responseHeaders(request)[name]));
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers: result });
}

const rateBuckets = new Map();
function rateLimit(request, scope, limit) {
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
  const now = Date.now();
  const key = scope + ":" + ip;
  const bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start > 60000) {
    rateBuckets.set(key, { start: now, count: 1 });
    return null;
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return json({ error: "too many requests" }, 429, request);
  }
  return null;
}

async function proxyAudio(targetUrl, depth, env, request) {
  if (depth > 4) return json({ error: "too many redirects" }, 502, request);
  const host = targetUrl.hostname.toLowerCase();
  if (!allowedHost(host, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"])) return json({ error: "forbidden" }, 403, request);
  const range = request && request.headers ? request.headers.get("Range") : null;
  const requestHeaders = range && depth > 0 ? { Range: range } : {};
  const response = await safeFetch(targetUrl.toString(), { headers: requestHeaders }, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"]);
  if (response.status === 416) {
    const unsatisfied = passthrough(response, request);
    if (hasTemporaryParams(targetUrl.toString())) {
      unsatisfied.headers.set("Cache-Control", "no-store");
      unsatisfied.headers.delete("CDN-Cache-Control");
    }
    return unsatisfied;
  }
  if (!response.ok && response.status !== 206) {
    console.error("audio upstream failed", host, response.status);
    return json({ error: "upstream failed" }, 502, request);
  }
  const type = response.headers.get("Content-Type") || "";
  if (/json|text\//i.test(type)) {
    const text = new TextDecoder().decode(await response.arrayBuffer()).trim();
    if (/^https?:\/\//i.test(text)) {
      try {
        return await proxyAudio(new URL(text), depth + 1, env, request);
      } catch (error) {
        return json({ error: "invalid audio url" }, 502, request);
      }
    }
    if (text.startsWith("{")) {
      try {
        const parsed = JSON.parse(text);
        if (parsed && parsed.url) return await proxyAudio(new URL(String(parsed.url)), depth + 1, env, request);
      } catch (error) {}
    }
  }
  const result = passthrough(response, request);
  if (hasTemporaryParams(targetUrl.toString())) {
    result.headers.set("Cache-Control", "no-store");
    result.headers.delete("CDN-Cache-Control");
  }
  return result;
}

async function proxyHls(targetUrl, base, depth, env, request) {
  if (depth > 4) return json({ error: "too many redirects" }, 502, request);
  const host = targetUrl.hostname.toLowerCase();
  if (!allowedHost(host, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"])) return json({ error: "forbidden" }, 403, request);
  const temporary = hasTemporaryParams(targetUrl.toString());
  const key = temporary ? "" : await cacheKey(targetUrl.toString());
  const hit = key ? await cachedResponse(env, key, request) : null;
  if (hit) return hit;
  const range = request && request.headers ? request.headers.get("Range") : null;
  const response = await safeFetch(targetUrl.toString(), { headers: range ? { Range: range } : {} }, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"]);
  if (response.status === 206) return passthrough(response, request);
  if (!response.ok) {
    console.error("hls upstream failed", host, response.status);
    return json({ error: "upstream failed" }, 502, request);
  }
  const type = response.headers.get("Content-Type") || "";
  const textual = /mpegurl|json|text\//i.test(type);
  let text = "";
  let trimmed = "";
  const raw = await response.arrayBuffer();
  if (textual) {
    text = new TextDecoder().decode(raw);
    trimmed = text.trim();
  }
  if (textual && trimmed.startsWith("#EXTM3U")) {
    const rewritten = text.split("\n").map(line => {
      const value = line.trim();
      if (!value) return line;
      if (value.startsWith("#")) {
        return line.replace(/URI="([^"]+)"/g, (full, uri) => {
          const next = hlsTarget(uri, targetUrl, base);
          return next ? 'URI="' + next + '"' : full;
        });
      }
      return hlsTarget(value, targetUrl, base) || line;
    }).join("\n");
    const bytes = new TextEncoder().encode(rewritten);
    if (key) await storeResponse(env, key, bytes, "application/vnd.apple.mpegurl");
    return okResponse(bytes, "application/vnd.apple.mpegurl", temporary ? "no-store" : null, request);
  }
  if (textual && /^https?:\/\//i.test(trimmed)) {
    let next;
    try {
      next = new URL(trimmed);
    } catch (error) {
      return json({ error: "invalid url" }, 400, request);
    }
    return proxyHls(next, base, depth + 1, env, request);
  }
  if (textual && trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && parsed.url) {
        const next = new URL(String(parsed.url));
        return proxyHls(next, base, depth + 1, env, request);
      }
    } catch {}
  }
  const buffer = raw;
  if (key) await storeResponse(env, key, buffer, type || "application/octet-stream");
  return serveBytes(buffer, type || "application/octet-stream", request, temporary
    ? { "Cache-Control": "no-store", "CDN-Cache-Control": "no-store", "X-Villife-Cache": "DYNAMIC" }
    : { "X-Villife-Cache": "MISS" });
}

function lrcTime(ms) {
  const total = Math.max(0, Number(ms) || 0);
  const minutes = Math.floor(total / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const hundredths = Math.floor((total % 1000) / 10);
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0") + "." + String(hundredths).padStart(2, "0");
}

function streamProtocol(value) {
  const protocol = String(value || "auto").toLowerCase();
  return protocol === "auto" || protocol === "hls" || protocol === "progressive" ? protocol : null;
}

function streamError(code, message, status, request, retryable) {
  return json({ ok: false, error: { code: code, message: message, retryable: !!retryable } }, status, request);
}

async function streamInfo(numeric) {
  const response = await soundcloud("tracks/" + numeric);
  if (!response.ok) return null;
  const track = await response.json().catch(() => null);
  const list = (track && track.media && track.media.transcodings) || [];
  return {
    hls: list.find(item => item && item.url && item.format && String(item.format.protocol || "").toLowerCase() === "hls"),
    progressive: list.find(item => item && item.url && item.format && String(item.format.protocol || "").toLowerCase() === "progressive")
  };
}

function transcodingUrl(item) {
  return item.url + (item.url.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
}

function expiryOf(item) {
  try {
    const value = new URL(item.url).searchParams.get("expires");
    if (value && /^\d+$/.test(value)) return new Date(Number(value) * 1000).toISOString();
  } catch (error) {}
  return null;
}

async function deliverV1(numeric, protocol, env, request) {
  const info = await streamInfo(numeric);
  if (!info) return streamError("TRACK_UNAVAILABLE", "The track is unavailable", 502, request, true);
  const sendProgressive = async item => {
    let targetUrl;
    try {
      targetUrl = new URL(transcodingUrl(item));
    } catch (error) {
      return streamError("UPSTREAM_ERROR", "The audio url is invalid", 502, request, true);
    }
    let delivered = await proxyAudio(targetUrl, 0, env, request);
    if (delivered.status === 502) {
      const fresh = await freshTranscoding(numeric, "progressive");
      if (fresh) {
        try {
          delivered = await proxyAudio(new URL(fresh), 0, env, request);
        } catch (error) {}
      }
    }
    if (delivered.status === 502) return streamError("UPSTREAM_ERROR", "The audio source failed", 502, request, true);
    return delivered;
  };
  if (protocol !== "progressive" && info.hls) {
    const source = transcodingUrl(info.hls);
    const playlist = "#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=128000\n" + new URL(request.url).origin + "/hls?url=" + encodeURIComponent(source) + "\n";
    return okResponse(new TextEncoder().encode(playlist), "application/vnd.apple.mpegurl", null, request);
  }
  if (protocol !== "hls" && info.progressive) return sendProgressive(info.progressive);
  if (protocol === "hls" && info.progressive) return sendProgressive(info.progressive);
  return streamError("STREAM_UNAVAILABLE", "The audio stream is unavailable", 502, request, true);
}

async function tasteRecommendations(env, request, origin) {
  const token = env && env.TASTE_TOKEN;
  if (!token) return json({ error: "Recommendations token is not configured" }, 503, request);
  const limited = rateLimit(request, "taste", 30);
  if (limited) return limited;
  let response;
  try {
    response = await fetch(env.TASTE_API, {
      headers: { Authorization: "OAuth " + token, "User-Agent": "Villife/1.0", Accept: "application/json" }
    });
  } catch (error) {
    return json({ error: "Recommendations are unreachable" }, 502, request);
  }
  if (!response.ok) return json({ error: "Recommendations unavailable" }, 502, request);
  const data = await response.json().catch(() => null);
  const sequence = (data && data.result && Array.isArray(data.result.sequence)) ? data.result.sequence : [];
  const seeds = [];
  const seenSeed = new Set();
  for (const item of sequence) {
    const track = item && item.type === "track" && item.track;
    if (!track || !track.title) continue;
    const artist = Array.isArray(track.artists) ? track.artists.map(a => a && a.name).filter(Boolean).join(" ") : "";
    const key = (track.title + "|" + artist).toLowerCase();
    if (seenSeed.has(key)) continue;
    seenSeed.add(key);
    seeds.push({ title: track.title, artist: artist });
    if (seeds.length >= 16) break;
  }
  if (!seeds.length) return json([], 200, request);
  const groups = await Promise.all(seeds.map(async seed => {
    try {
      const query = encodeURIComponent((seed.title + " " + seed.artist).trim());
      const result = await soundcloud("search/tracks?q=" + query + "&limit=3");
      if (!result.ok) return [];
      const payload = await result.json().catch(() => null);
      const collection = (payload && Array.isArray(payload.collection)) ? payload.collection : [];
      const playable = collection.find(item => item && item.id && item.streamable !== false);
      return playable ? [proxyArt(mapTrack(playable), origin)] : [];
    } catch (error) {
      return [];
    }
  }));
  const out = [];
  const used = new Set();
  for (const group of groups) {
    for (const track of group) {
      if (used.has(track.id)) continue;
      used.add(track.id);
      out.push(track);
    }
  }
  return json(out, 200, request);
}


function decodeEntities(value) {
  return String(value || "")
    .replace(/&#x27;/gi, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

async function geminiTranslate(lines, env) {
  const key = env && env.GEMINI_API_KEY;
  if (!key || !lines.length) return null;
  const model = (env.GEMINI_MODEL || "gemini-2.0-flash").slice(0, 40);
  const target = (env.GOOGLE_TRANSLATE_TARGET || "en").slice(0, 20);
  const prompt = "Translate these song lyric lines into " + target + ". Return only the translated lines, one per line, in the exact same order and count. Do not add explanations, quotes, numbering or timestamps.\n\n" + lines.join("\n");
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(key), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2 } })
    });
    if (!response.ok) return null;
    const data = await response.json();
    const text = data && data.candidates && data.candidates[0] && data.candidates[0].content && Array.isArray(data.candidates[0].content.parts)
      ? data.candidates[0].content.parts.map(part => String(part.text || "")).join("")
      : "";
    if (!text) return null;
    const values = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    return values.length === lines.length ? values.map(decodeEntities) : null;
  } catch (error) {
    return null;
  }
}

async function freeTranslate(lines, env) {
  if (!lines.length) return null;
  const target = (env && env.GOOGLE_TRANSLATE_TARGET) || "en";
  try {
    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + encodeURIComponent(target) + "&dt=t&q=" + encodeURIComponent(lines.join("\n"));
    const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return null;
    const data = await response.json();
    const segments = Array.isArray(data && data[0]) ? data[0] : [];
    const text = segments.map(item => String((item && item[0]) || "")).join("");
    const values = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    return values.length === lines.length ? values.map(decodeEntities) : null;
  } catch (error) {
    return null;
  }
}

async function aiTranslate(lines, env) {
  if (!env || !env.AI || !lines.length) return null;
  const target = ((env && env.GOOGLE_TRANSLATE_TARGET) || "en").slice(0, 10);
  const results = new Array(lines.length);
  for (let offset = 0; offset < lines.length; offset += 12) {
    const chunk = lines.slice(offset, offset + 12);
    const done = await Promise.all(chunk.map(async (line, index) => {
      try {
        const response = await env.AI.run("@cf/meta/m2m100-1.2b", { text: line, target_lang: target });
        const text = String((response && response.translated_text) || "").trim();
        return text || line;
      } catch (error) {
        return line;
      }
    }));
    done.forEach((value, index) => { results[offset + index] = value; });
  }
  return results;
}

async function translateLines(lines, env) {
  const aiResult = await aiTranslate(lines, env);
  if (aiResult) return aiResult;
  const geminiResult = await geminiTranslate(lines, env);
  if (geminiResult) return geminiResult;
  const key = env && env.GOOGLE_TRANSLATE_KEY;
  if (key) {
    const target = (env.GOOGLE_TRANSLATE_TARGET || "en").slice(0, 10);
    try {
      const response = await fetch("https://translation.googleapis.com/language/translate/v2?key=" + encodeURIComponent(key), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ q: lines, target: target, format: "text" })
      });
      if (response.ok) {
        const data = await response.json();
        const list = data && data.data && Array.isArray(data.data.translations) ? data.data.translations : [];
        if (list.length === lines.length) return list.map(item => decodeEntities(item.translatedText));
      }
    } catch (error) {}
  }
  return freeTranslate(lines, env);
}
function translationParts(text, timed) {
  if (!text) return { lines: [], rebuild: () => "" };
  if (timed) {
    const lines = String(text).split(/\r?\n/).filter(Boolean);
    const parts = lines.map(line => {
      const match = /^(\[[^\]]+\])(.*)$/.exec(line);
      return match ? { prefix: match[1], text: match[2].replace(/<\d+:\d+(?:\.\d+)?>/g, "").trim() } : { prefix: "", text: line.trim() };
    });
    return { lines: parts.filter(p => p.text).map(p => p.text), rebuild: values => { let index = 0; return parts.map(p => p.prefix + (p.text ? (values[index++] || "") : "")).join("\n"); } };
  }
  const lines = String(text).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  return { lines: lines, rebuild: values => values.join("\n") };
}

async function translateLyrics(found, env) {
  if (!found) return found;
  const synced = translationParts(found.synced, true);
  const plain = translationParts(found.plain, false);
  const source = synced.lines.length ? synced : plain;
  if (!source.lines.length) return found;
  const values = await translateLines(source.lines, env);
  if (!values) return found;
  const other = source === synced ? plain : synced;
  const otherValues = other.lines.length ? await translateLines(other.lines, env) : null;
  return Object.assign({}, found, {
    plain: source === plain ? plain.rebuild(values) : (otherValues ? plain.rebuild(otherValues) : found.plain),
    synced: source === synced ? synced.rebuild(values) : (otherValues ? synced.rebuild(otherValues) : found.synced),
    originalPlainLyrics: found.plain,
    originalSyncedLyrics: found.synced,
    translated: true
  });
}

export default {
  async fetch(request, env) {
    const reply = (value, status) => json(value, status, request);
    if (request.method === "OPTIONS") return new Response(null, { headers: responseHeaders(request) });
    const url = new URL(request.url);
    if (env && env.SC_CLIENT_ID && !clientId) clientId = env.SC_CLIENT_ID;
    const q = (url.searchParams.get("q") || "").trim();
    const rawLimit = Number(url.searchParams.get("limit"));
    const trackLimit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(40, Math.floor(rawLimit)) : 24;
    const playlistLimit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(24, Math.floor(rawLimit)) : 12;
    const id = url.searchParams.get("id") || "";
    if (url.pathname === "/debug/translate") {
      const lines = ["あなたに会いたい", "どこにいるの?"];
      const out = {};
      try {
        const response = await env.AI.run("@cf/meta/m2m100-1.2b", { text: "あなたに会いたい", target_lang: "en" });
        out.response = JSON.stringify(response).slice(0, 500);
      } catch (e) { out.error = String(e); }
      return json(out, 200, request);
    }
    if (url.pathname === "/v1/stream/status") {
      return reply({ ok: true, worker: "9", r2: !!media(env) });
    }
    if (url.pathname === "/v1/taste/recommendations") {
      return tasteRecommendations(env, request, url.origin);
    }
    if (url.pathname === "/v1/stream/resolve") {
      const numeric = String(id).replace(/^sc:/, "");
      if (!/^\d+$/.test(numeric)) return streamError("TRACK_UNAVAILABLE", "Invalid track id", 400, request, false);
      const info = await streamInfo(numeric);
      if (!info) return streamError("TRACK_UNAVAILABLE", "The track is unavailable", 502, request, true);
      const item = info.hls || info.progressive;
      if (!item) return streamError("STREAM_UNAVAILABLE", "The audio stream is unavailable", 502, request, true);
      const payload = {
        ok: true,
        track_id: "sc:" + numeric,
        protocol: info.hls ? "hls" : "progressive",
        supports_range: true,
        endpoints: {
          stream: "/v1/stream/" + numeric,
          refresh: "/v1/stream/" + numeric + "/refresh",
          hls: "/v1/stream/" + numeric + "/hls"
        }
      };
      const expires = expiryOf(item);
      if (expires) payload.expires_at = expires;
      return reply(payload);
    }
    if (url.pathname === "/v1/stream/warm") {
      const limited = rateLimit(request, "warm", 120);
      if (limited) return limited;
      const numeric = String(id).replace(/^sc:/, "");
      if (!/^\d+$/.test(numeric)) return streamError("TRACK_UNAVAILABLE", "Invalid track id", 400, request, false);
      const info = await streamInfo(numeric);
      const item = info && (info.hls || info.progressive);
      if (!item) return reply({ ok: true, ready: false });
      const source = transcodingUrl(item);
      try {
        const target = new URL(source);
        const probe = await safeFetch(target.toString(), { method: "GET", headers: { Range: "bytes=0-0" } }, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"]);
        return reply({ ok: true, ready: probe.ok || probe.status === 206 });
      } catch (error) {
        return reply({ ok: true, ready: false });
      }
    }
    const v1Stream = /^\/v1\/stream\/(\d+)$/.exec(url.pathname);
    if (v1Stream) {
      const limited = rateLimit(request, "stream", 120);
      if (limited) return limited;
      const protocol = streamProtocol(url.searchParams.get("protocol") || "auto");
      if (!protocol) return streamError("UNSUPPORTED_FORMAT", "Unsupported stream protocol", 400, request, false);
      return deliverV1(v1Stream[1], protocol, env, request);
    }
    const v1Refresh = /^\/v1\/stream\/(\d+)\/refresh$/.exec(url.pathname);
    if (v1Refresh) {
      const limited = rateLimit(request, "stream", 120);
      if (limited) return limited;
      const protocol = url.searchParams.get("protocol") === "hls" ? "hls" : "progressive";
      const fresh = await freshTranscoding(v1Refresh[1], protocol);
      if (!fresh) return streamError("STREAM_EXPIRED", "The stream url could not be refreshed", 502, request, true);
      return reply({ ok: true, protocol: protocol, refreshed: true });
    }
    const v1Hls = /^\/v1\/stream\/(\d+)\/hls$/.exec(url.pathname);
    if (v1Hls) {
      const limited = rateLimit(request, "hls", 300);
      if (limited) return limited;
      return deliverV1(v1Hls[1], "hls", env, request);
    }
    if (url.pathname === "/search") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      if (!q) return reply({ error: "no query" }, 400);
      const response = await soundcloud("search/tracks?q=" + encodeURIComponent(q) + "&limit=" + trackLimit);
      if (!response.ok) return reply({ error: "search unavailable" }, 502);
      const data = await response.json().catch(() => null);
      if (!data || !Array.isArray(data.collection)) return reply({ error: "bad upstream response" }, 502);
      const seen = new Set();
      const list = data.collection.filter(item => item && item.streamable !== false && item.media && Array.isArray(item.media.transcodings) && item.media.transcodings.some(entry => entry && entry.url && entry.format && /^(hls|progressive)$/i.test(String(entry.format.protocol || "")))).map(item => proxyArt(mapTrack(item), url.origin)).filter(item => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      });
      const greeting = newYearGreeting(url.origin);
      if (greeting) list.unshift(greeting);
      return reply(list.slice(0, trackLimit));
    }
    if (url.pathname === "/search/playlists") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      if (!q) return reply({ error: "no query" }, 400);
      const response = await soundcloud("search/playlists?q=" + encodeURIComponent(q) + "&limit=" + playlistLimit);
      if (!response.ok) return reply({ error: "search unavailable" }, 502);
      const data = await response.json().catch(() => null);
      if (!data || !Array.isArray(data.collection)) return reply({ error: "bad upstream response" }, 502);
      const seen = new Set();
      const list = data.collection.filter(item => item && item.id).map(item => proxyArt(mapPlaylist(item), url.origin)).filter(item => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      });
      return reply(list);
    }
    if (url.pathname === "/stream") {
      const limited = rateLimit(request, "stream", 120);
      if (limited) return limited;
      const numeric = String(id).replace(/^sc:/, "");
      if (!/^\d+$/.test(numeric)) return reply({ error: "invalid id" }, 400);
      const protocol = url.searchParams.get("protocol") || "auto";
      const trackResponse = await soundcloud("tracks/" + numeric);
      if (!trackResponse.ok) return reply({ error: "track unavailable" }, 502);
      const track = await trackResponse.json();
      const transcodings = (track.media && track.media.transcodings) || [];
      const hls = transcodings.find(item => item && item.format && String(item.format.protocol || "").toLowerCase() === "hls" && item.url);
      const progressive = transcodings.find(item => item && item.format && String(item.format.protocol || "").toLowerCase() === "progressive" && item.url);
      const buildSource = item => item.url + (item.url.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
      if (protocol !== "progressive" && hls) {
        const source = buildSource(hls);
        const playlist = "#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=128000\n" + url.origin + "/hls?url=" + encodeURIComponent(source) + "\n";
        return okResponse(new TextEncoder().encode(playlist), "application/vnd.apple.mpegurl", null, request);
      }
      if (protocol !== "hls" && progressive) {
        let targetUrl;
        try {
          targetUrl = new URL(buildSource(progressive));
        } catch (error) {
          return reply({ error: "invalid audio url" }, 502);
        }
        let delivered = await proxyAudio(targetUrl, 0, env, request);
        if (delivered.status === 502) {
          const fresh = await freshTranscoding(numeric, "progressive");
          if (fresh) {
            try {
              delivered = await proxyAudio(new URL(fresh), 0, env, request);
            } catch (error) {}
          }
        }
        return delivered;
      }
      if (protocol === "progressive" && hls) {
        const source = buildSource(hls);
        const playlist = "#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=128000\n" + url.origin + "/hls?url=" + encodeURIComponent(source) + "\n";
        return okResponse(new TextEncoder().encode(playlist), "application/vnd.apple.mpegurl", null, request);
      }
      return reply({ error: "stream unavailable" }, 502);
    }
    if (url.pathname === "/hls") {
      const limited = rateLimit(request, "hls", 300);
      if (limited) return limited;
      const target = url.searchParams.get("url") || "";
      let targetUrl;
      try {
        targetUrl = new URL(target);
      } catch (error) {
        return reply({ error: "invalid url" }, 400);
      }
      let delivered = await proxyHls(targetUrl, url.origin, 0, env, request);
      if (delivered.status === 502) {
        const trackMatch = /tracks[:/](\d+)/.exec(target);
        if (trackMatch) {
          const fresh = await freshTranscoding(trackMatch[1], "hls");
          if (fresh) {
            try {
              delivered = await proxyHls(new URL(fresh), url.origin, 0, env, request);
            } catch (error) {}
          }
        }
      }
      return delivered;
    }
    if (url.pathname === "/playlist") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      const numeric = String(id).replace(/^sc-set:/, "");
      if (!/^\d+$/.test(numeric)) return reply({ error: "invalid playlist id" }, 400);
      const response = await soundcloud("playlists/" + numeric);
      if (!response.ok) return reply({ error: "playlist unavailable" }, 502);
      const data = await response.json().catch(() => null);
      if (!data) return reply({ error: "bad upstream response" }, 502);
      const tracks = Array.isArray(data.tracks)
        ? data.tracks.filter(item => item && item.streamable !== false && item.media && Array.isArray(item.media.transcodings) && item.media.transcodings.some(entry => entry && entry.url && entry.format && /^(hls|progressive)$/i.test(String(entry.format.protocol || "")))).map(item => proxyArt(mapTrack(item), url.origin))
        : [];
      const cover = data.artwork_url || (tracks[0] && tracks[0].artwork) || (data.user && data.user.avatar_url) || "";
      return reply({
        id: "sc-set:" + numeric,
        title: data.title || "",
        artist: (data.user && data.user.username) || "",
        artwork: cover ? proxyArt({ artwork: artwork(cover) }, url.origin).artwork : "",
        tracks: tracks,
        trackCount: tracks.length
      });
    }
    if (url.pathname === "/lyrics") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      const title = url.searchParams.get("track_name") || "";
      const artist = url.searchParams.get("artist_name") || "";
      if (!title || !artist) return reply({ error: "track name and artist are required" }, 400);
      const duration = Number(url.searchParams.get("duration")) || 0;
      const root = "https://lrclib.net/api/";
      const make = (synced, plain, item, source) => (synced || plain) ? { synced: synced, plain: plain, trackName: (item && item.trackName) || title, artistName: (item && item.artistName) || artist, source: source } : null;
      const fetchJson = (target, hosts, timeout) => safeFetch(new URL(target), { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(timeout || 3000) }, hosts);
      const pairs = [[title, artist]];
      const dash = title.indexOf(" - ");
      if (dash > 0) {
        const head = title.slice(0, dash).trim();
        const tail = title.slice(dash + 3).trim();
        if (tail && head) {
          pairs.push([tail, head]);
          if (head.toLowerCase() !== artist.toLowerCase()) pairs.push([tail, artist]);
        }
      }
      const getExact = (pair) => root + "get?track_name=" + encodeURIComponent(pair[0]) + "&artist_name=" + encodeURIComponent(pair[1]) + (duration > 0 ? "&duration=" + duration : "");
      const lrclibExact = (async () => {
        for (const pair of pairs) {
          try {
            const response = await fetchJson(getExact(pair), ["lrclib.net"]);
            if (!response.ok) continue;
            const data = await response.json();
            const hit = make(data.syncedLyrics || "", data.plainLyrics || "", data, "lrclib");
            if (hit) return hit;
          } catch (error) { }
        }
        return null;
      })();
      const lrclibSearch = (async () => {
        for (const pair of pairs) {
          try {
            const searchUrl = root + "search?track_name=" + encodeURIComponent(pair[0]) + "&artist_name=" + encodeURIComponent(pair[1]);
            const response = await fetchJson(searchUrl, ["lrclib.net"]);
            if (!response.ok) continue;
            const list = await response.json();
            const data = Array.isArray(list) ? list.find(item => item && (item.syncedLyrics || item.plainLyrics)) : null;
            const hit = data ? make(data.syncedLyrics || "", data.plainLyrics || "", data, "lrclib") : null;
            if (hit) return hit;
          } catch (error) { }
        }
        return null;
      })();
      const karalyr = (async () => {
        for (const pair of pairs) {
          try {
            const karalyrUrl = "https://karalyr.com/api/get?artist_name=" + encodeURIComponent(pair[1]) + "&track_name=" + encodeURIComponent(pair[0]) + (duration > 0 ? "&duration=" + duration : "");
            const response = await fetchJson(karalyrUrl, ["karalyr.com"]);
            if (!response.ok) continue;
            const data = await response.json();
            const hit = make(data.syncedLyrics || "", data.plainLyrics || "", data, "karalyr");
            if (hit) return hit;
          } catch (error) { }
        }
        return null;
      })();
      const lrcmux = (async () => {
        for (const pair of pairs) {
          try {
            const lrcmuxUrl = "https://api.lrcmux.dev/get?artist=" + encodeURIComponent(pair[1]) + "&title=" + encodeURIComponent(pair[0]);
            const response = await fetchJson(lrcmuxUrl, ["lrcmux.dev"], 6000);
            if (!response.ok) continue;
            const data = await response.json();
            const lines = Array.isArray(data.lines) ? data.lines : [];
            if (!lines.length) continue;
            const plain = lines.map(line => String(line.text || "")).join("\n");
            const lrc = lines.map(line => {
              const words = Array.isArray(line.words) && line.words.length
                ? line.words.map(word => "<" + lrcTime(word.start) + ">" + String(word.text || "")).join("")
                : String(line.text || "");
              return "[" + lrcTime(line.start) + "]" + words;
            }).join("\n");
            const track = (data.track || {});
            return make(lrc, plain, { trackName: track.title, artistName: track.artist }, "lrcmux");
          } catch (error) { }
        }
        return null;
      })();
      const lyrica = (async () => {
        for (const pair of pairs) {
          try {
            const lyricaUrl = "https://test-0k.onrender.com/lyrics/?artist=" + encodeURIComponent(pair[1]) + "&song=" + encodeURIComponent(pair[0]) + "&timestamps=true";
            const response = await fetchJson(lyricaUrl, ["onrender.com"]);
            if (!response.ok) continue;
            const result = await response.json();
            const item = result && result.status === "success" ? result.data : null;
            if (!item) continue;
            const timed = Array.isArray(item.timed_lyrics) ? item.timed_lyrics : [];
            const lrc = timed.map(line => "[" + lrcTime(line.start_time) + "]" + String(line.text || "")).join("\n");
            return make(lrc, String(item.lyrics || ""), { trackName: item.title, artistName: item.artist }, "lyrica");
          } catch (error) { }
        }
        return null;
      })();
      const rawFound = await lrclibExact || await lrclibSearch || await karalyr || await lrcmux || await lyrica || null;
      const found = rawFound ? await translateLyrics(rawFound, env) : null;
      return reply({
        found: !!found,
        source: found ? found.source : "",
        trackName: found ? found.trackName : title,
        artistName: found ? found.artistName : artist,
        translated: !!(found && found.translated),
        originalSyncedLyrics: found ? (found.originalSyncedLyrics || "") : "",
        originalPlainLyrics: found ? (found.originalPlainLyrics || "") : "",
        syncedLyrics: found ? found.synced : "",
        plainLyrics: found ? found.plain : ""
      });
    }
    if (url.pathname === "/spotify/track" || url.pathname === "/spotify/playlist") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      if (!/^[A-Za-z0-9]{22}$/.test(id)) return reply({ error: "invalid Spotify id" }, 400);
      const kind = url.pathname === "/spotify/track" ? "track" : "playlist";
      try {
        const target = new URL("https://open.spotify.com/oembed?url=https://open.spotify.com/" + kind + "/" + id);
        const response = await safeFetch(target, { headers: { Accept: "application/json" } }, ["open.spotify.com"]);
        if (!response.ok) return reply({ error: "Spotify metadata unavailable" }, 502);
        const data = await response.json();
        return reply({
          id: "spotify:" + id,
          title: data.title || "",
          artist: data.author_name || "",
          artwork: data.thumbnail_url || "",
          tracks: []
        });
      } catch (error) {
        return reply({ error: "Spotify metadata unavailable" }, 502);
      }
    }
    if (url.pathname === "/debug") {
      if (!env.PURGE_SECRET || request.headers.get("X-Purge-Key") !== env.PURGE_SECRET) return reply({ error: "not found" }, 404);
      const bucket = media(env);
      let objects = null;
      let error = null;
      try {
        if (bucket) {
          const listed = await bucket.list();
          objects = listed.objects.length;
        }
      } catch (failure) {
        error = String(failure);
      }
      return reply({ version: "9", r2: !!bucket, objects: objects, error: error });
    }
    if (url.pathname === "/purge") {
      const bucket = media(env);
      const key = url.searchParams.get("key") || "";
      if (!bucket || !env.PURGE_SECRET || request.headers.get("X-Purge-Key") !== env.PURGE_SECRET || !/^[a-f0-9]{64}$/.test(key)) {
        return reply({ error: "not found" }, 404);
      }
      await bucket.delete(key);
      return reply({ purged: key });
    }
    if (url.pathname === "/warm") {
      const limited = rateLimit(request, "warm", 120);
      if (limited) return limited;
      if (!id) return reply({ ready: true });
      const numeric = String(id).replace(/^sc:/, "");
      if (!/^\d+$/.test(numeric)) return reply({ error: "invalid id" }, 400);
      const trackResponse = await soundcloud("tracks/" + numeric);
      if (!trackResponse.ok) return reply({ ready: false });
      const track = await trackResponse.json().catch(() => null);
      const transcodings = (track && track.media && track.media.transcodings) || [];
      const item = transcodings.find(entry => entry && entry.format && String(entry.format.protocol || "").toLowerCase() === "hls" && entry.url)
        || transcodings.find(entry => entry && entry.format && String(entry.format.protocol || "").toLowerCase() === "progressive" && entry.url);
      if (!item) return reply({ ready: false });
      const source = item.url + (item.url.includes("?") ? "&" : "?") + "client_id=" + encodeURIComponent(clientId);
      try {
        const target = new URL(source);
        const probe = await safeFetch(target.toString(), { method: "GET", headers: { Range: "bytes=0-0" } }, ["soundcloud.com", "sndcdn.com", "soundcloud.cloud"]);
        return reply({ ready: probe.ok || probe.status === 206 });
      } catch (error) {
        return reply({ ready: false });
      }
    }
    if (url.pathname === "/artist") {
      const limited = rateLimit(request, "search", 180);
      if (limited) return limited;
      const rawId = url.searchParams.get("id") || "";
      if (rawId) {
        const numeric = String(rawId).replace(/^sc:/, "");
        const empty = { artist: { name: "", avatar: "", followers: 0 }, tracks: [] };
        if (!/^\d+$/.test(numeric)) return reply(empty);
        const userResponse = await soundcloud("users/" + numeric);
        if (!userResponse.ok) return reply(empty);
        const user = await userResponse.json().catch(() => null);
        if (!user) return reply(empty);
        const tracksResponse = await soundcloud("users/" + numeric + "/tracks?limit=200");
        const trackData = await tracksResponse.json().catch(() => null);
        const tracks = (trackData && Array.isArray(trackData.collection) ? trackData.collection : [])
          .filter(item => item && item.streamable !== false && item.media && Array.isArray(item.media.transcodings) && item.media.transcodings.some(entry => entry && entry.url && entry.format && /^(hls|progressive)$/i.test(String(entry.format.protocol || ""))))
          .map(item => proxyArt(mapTrack(item), url.origin));
        return reply({
          artist: {
            id: "sc:" + numeric,
            name: user.username || "",
            avatar: artwork(user.avatar_url || ""),
            followers: Number(user.followers_count || 0)
          },
          tracks: tracks
        });
      }
      const name = url.searchParams.get("name") || "";
      if (!name) return reply([], 200);
      const response = await soundcloud("search/users?q=" + encodeURIComponent(name) + "&limit=5");
      const data = await response.json();
      const list = Array.isArray(data.collection) ? data.collection.map(user => ({ id: "sc:" + user.id, name: user.username || "" })) : [];
      return reply(list);
    }
    if (url.pathname === "/image") {
      const limited = rateLimit(request, "image", 600);
      if (limited) return limited;
      const target = url.searchParams.get("url") || "";
      let targetUrl;
      try {
        targetUrl = new URL(target);
      } catch (error) {
        return reply({ error: "invalid url" }, 400);
      }
      const host = targetUrl.hostname.toLowerCase();
      if (!allowedHost(host, ["soundcloud.com", "sndcdn.com"])) return reply({ error: "forbidden" }, 403);
      const key = await cacheKey(targetUrl.toString());
      const hit = await cachedResponse(env, key, request);
      if (hit) return hit;
      const range = request.headers.get("Range");
      const response = await safeFetch(targetUrl.toString(), { headers: range ? { Range: range } : {} }, ["soundcloud.com", "sndcdn.com"]);
      if (response.status === 206) return passthrough(response, request);
      if (!response.ok) {
        console.error("image upstream failed", host, response.status);
        return reply({ error: "image unavailable" }, 502);
      }
      const type = response.headers.get("Content-Type") || "image/jpeg";
      const buffer = await response.arrayBuffer();
      await storeResponse(env, key, buffer, type);
      return serveBytes(buffer, type, request, { "X-Villife-Cache": "MISS" });
    }
    return reply({ error: "not found" }, 404);
  }
};
