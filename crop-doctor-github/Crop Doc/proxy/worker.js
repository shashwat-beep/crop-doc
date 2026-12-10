// Cloudflare Worker: keeps your Gemini API key off the website.
// Deploy: `npx wrangler deploy`, then `npx wrangler secret put GEMINI_API_KEY`.
const ALLOWED_ORIGINS = ["https://YOUR-USERNAME.github.io"]; // change this
const MODEL = "gemini-3.5-flash";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const ok = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": ok ? origin : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "content-type",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (!ok || req.method !== "POST") return new Response("Forbidden", { status: 403, headers: cors });

    const body = await req.json();
    // Lock the request shape so the key cannot be reused for anything else.
    const safe = {
      contents: body.contents,
      generationConfig: { maxOutputTokens: 1024, temperature: 0.3 },
    };
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify(safe),
      }
    );
    return new Response(r.body, { status: r.status, headers: { ...cors, "content-type": "application/json" } });
  },
};
