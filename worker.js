// Kashta Clean AI proxy - Cloudflare Worker
// Keeps the Gemini API key secret. Set two variables in the Worker's settings:
//   GEMINI_KEY      (type: Secret)  your Gemini API key
//   ALLOWED_ORIGIN  (type: Text)    e.g. https://yourname.github.io   (no path, no trailing slash)

export default {
  async fetch(req, env) {
    const allowed = env.ALLOWED_ORIGIN || '*';
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed === '*' ? '*' : allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Kashta Clean AI proxy is running.', { headers: cors });
    if (allowed !== '*' && origin !== allowed) return new Response('Forbidden', { status: 403, headers: cors });

    let data;
    try { data = await req.json(); } catch (e) { return new Response('Bad request', { status: 400, headers: cors }); }

    const model = /^[a-z0-9.\-]+$/i.test(data.model || '') ? data.model : 'gemini-2.5-flash';
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_KEY}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data.body) }
    );
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  },
};
