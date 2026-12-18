// Kashta Clean AI proxy - Cloudflare Worker
// Keeps the Gemini API key secret, limits how much it can be used,
// and stamps every response with the server time (X-Server-Time) so phone clocks can't be faked.
// Set these variables in the Worker's Settings -> Variables and Secrets:
//   GEMINI_KEY      (Secret)  your Gemini API key
//   ALLOWED_ORIGIN  (Text)    e.g. https://yourname.github.io   (no path, no trailing slash)
// Optional:
//   PER_IP_LIMIT    (Text)    max AI requests per phone/IP per hour (default 30)
//   HOURLY_LIMIT    (Text)    max AI requests in total per hour (default 200)

const ipHits = new Map(); // ip -> [timestamps]
let totalHits = [];       // timestamps

export default {
  async fetch(req, env) {
    const allowed = env.ALLOWED_ORIGIN || '*';
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed === '*' ? '*' : allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Expose-Headers': 'X-Server-Time',
      'X-Server-Time': String(Date.now()), // trusted server clock for check-in/check-out timing
    };
    const json = (obj, status) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Kashta Clean AI proxy is running.', { headers: cors });
    if (allowed !== '*' && origin !== allowed) return json({ error: { message: 'Forbidden' } }, 403);

    // Basic rate limits (per Worker instance - a simple safety net, not a hard guarantee)
    const now = Date.now(), hour = 3600 * 1000;
    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const perIp = +(env.PER_IP_LIMIT || 30), total = +(env.HOURLY_LIMIT || 200);
    const mine = (ipHits.get(ip) || []).filter(t => now - t < hour);
    totalHits = totalHits.filter(t => now - t < hour);
    if (mine.length >= perIp) return json({ error: { message: 'Too many scans from this phone. Please try again later.' } }, 429);
    if (totalHits.length >= total) return json({ error: { message: 'The app is busy. Please try again later.' } }, 429);
    mine.push(now); ipHits.set(ip, mine); totalHits.push(now);

    let data;
    try { data = await req.json(); } catch (e) { return json({ error: { message: 'Bad request' } }, 400); }
    // Reject oversized uploads (the app sends images resized to ~1024 px)
    if (JSON.stringify(data).length > 3_000_000) return json({ error: { message: 'Image too large' } }, 413);

    const model = /^[a-z0-9.\-]+$/i.test(data.model || '') ? data.model : 'gemini-3.5-flash-lite';
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_KEY}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data.body) }
    );
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  },
};
