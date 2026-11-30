const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,HEAD,OPTIONS",
  "Access-Control-Allow-Headers": "Range,Content-Type",
  "Access-Control-Expose-Headers": "Content-Range,Accept-Ranges,Content-Length",
  "X-Villife-Cdn": "1"
};

function rangeSlice(request, size) {
  const value = request.headers.get("Range") || "";
  const match = /^bytes=(\d*)-(\d*)$/.exec(value.trim());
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

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: headers });
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("method not allowed", { status: 405, headers: headers });
    const url = new URL(request.url);
    let key;
    try {
      key = decodeURIComponent(url.pathname.replace(/^\/+/, "")).slice(0, 512);
    } catch (error) {
      return new Response("invalid key", { status: 400, headers: headers });
    }
    if (!key) return new Response("Successfully", { headers: headers });
    const object = await env.MEDIA.get(key);
    if (!object) return new Response("not found", { status: 404, headers: headers });
    const buffer = await object.arrayBuffer();
    const size = buffer.byteLength;
    const slice = rangeSlice(request, size);
    const result = Object.assign({}, headers, {
      "Content-Type": (object.httpMetadata && object.httpMetadata.contentType) || "application/octet-stream",
      "Accept-Ranges": "bytes",
      "Content-Length": slice ? String(slice.end - slice.start + 1) : String(size),
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800"
    });
    if (slice) {
      result["Content-Range"] = "bytes " + slice.start + "-" + slice.end + "/" + size;
      return new Response(request.method === "HEAD" ? null : buffer.slice(slice.start, slice.end + 1), { status: 206, headers: result });
    }
    return new Response(request.method === "HEAD" ? null : buffer, { status: 200, headers: result });
  }
};
