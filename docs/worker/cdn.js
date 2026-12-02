const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,HEAD,OPTIONS",
  "Access-Control-Allow-Headers": "Range,Content-Type",
  "Access-Control-Expose-Headers": "Content-Range,Accept-Ranges,Content-Length",
  "X-Villife-Cdn": "1"
};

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
    const wantsRange = request.headers.has("Range");
    let object;
    try {
      if (request.method === "HEAD") object = await env.MEDIA.head(key);
      else object = await env.MEDIA.get(key, wantsRange ? { range: request.headers } : undefined);
    } catch (error) {
      if (wantsRange) {
        const head = await env.MEDIA.head(key).catch(() => null);
        if (head) return new Response(null, { status: 416, headers: Object.assign({}, headers, { "Content-Range": "bytes */" + head.size }) });
      }
      return new Response("storage error", { status: 502, headers: headers });
    }
    if (!object) return new Response("not found", { status: 404, headers: headers });
    const size = object.size;
    const result = Object.assign({}, headers, {
      "Content-Type": (object.httpMetadata && object.httpMetadata.contentType) || "application/octet-stream",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "ETag": object.httpEtag
    });
    if (request.method === "HEAD") {
      result["Content-Length"] = String(size);
      return new Response(null, { status: 200, headers: result });
    }
    const range = wantsRange && object.range ? object.range : null;
    if (range && (typeof range.offset === "number" || typeof range.suffix === "number")) {
      let start;
      let length;
      if (typeof range.suffix === "number") {
        length = Math.min(range.suffix, size);
        start = size - length;
      } else {
        start = range.offset;
        length = typeof range.length === "number" ? Math.min(range.length, size - start) : size - start;
      }
      result["Content-Length"] = String(length);
      result["Content-Range"] = "bytes " + start + "-" + (start + length - 1) + "/" + size;
      return new Response(object.body, { status: 206, headers: result });
    }
    result["Content-Length"] = String(size);
    return new Response(object.body, { status: 200, headers: result });
  }
};
