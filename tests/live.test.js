const live = !!Deno.env.get("VILLIFE_LIVE");

Deno.test({
  name: "live catalog health",
  ignore: !live,
  async fn() {
    const response = await fetch("https://api.villife.org/health", { headers: { Origin: "https://villife.org" } });
    if (!response.ok) throw new Error("health status " + response.status);
    const body = await response.json();
    if (!body.ready || !body.db || !body.r2) throw new Error("health bindings missing");
    if (response.headers.get("Access-Control-Allow-Origin") !== "https://villife.org") throw new Error("missing CORS header");
  }
});

Deno.test({
  name: "live search warm and range",
  ignore: !live,
  async fn() {
    const warm = await fetch("https://source.villife.org/warm", { headers: { Origin: "https://villife.org" } });
    if (!warm.ok) throw new Error("warm status " + warm.status);
    const image = await fetch("https://source.villife.org/image?url=" + encodeURIComponent("https://i1.sndcdn.com/avatars-penH6dVCFB756FRJ-wGyXxA-large.jpg"), {
      headers: { Origin: "https://villife.org", Range: "bytes=0-1023" }
    });
    if (image.status !== 206) throw new Error("range status " + image.status);
    if (image.headers.get("Access-Control-Allow-Origin") !== "https://villife.org") throw new Error("missing CORS header");
  }
});
