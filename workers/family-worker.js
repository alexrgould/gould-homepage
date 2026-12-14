// Family Homepage Worker (Cloudflare Workers, module syntax).
//
// One Worker for everything the app can't do from the browser alone:
//   POST /              Claude AI: forwards the app's request to Anthropic with your key
//   POST /tts           "Natural voice" for the kitchen fact (Google Cloud Text-to-Speech)
//   POST /google/token  Google Calendar sign-in: swaps a code or refresh token using your client secret
//   POST /sonos/token   Sonos sign-in: same, with your Sonos key and secret
//   POST /sonos/api     Sonos controls: relays a call to the Sonos Control API
//   GET  /fetch?url=    Fetches a recipe page or blog feed for import (browsers can't read other sites)
//   GET  /              Health check: shows which features are set up (never the values)
//
// Secrets (Settings -> Variables and Secrets, type "Secret"); each feature works once its secret is set:
//   ANTHROPIC_API_KEY     AI helpers (console.anthropic.com)
//   GOOGLE_CLIENT_SECRET  Google Calendar (the OAuth client's secret; its client ID comes from the app)
//   SONOS_CLIENT_ID       Sonos (the integration's Key, same as sonosClientId in config.js)
//   SONOS_CLIENT_SECRET   Sonos (the integration's Secret)
//   GOOGLE_TTS_API_KEY    Natural voice (a Google Cloud API key limited to Text-to-Speech)
// Variable (type "Text"), strongly recommended:
//   ALLOWED_ORIGIN        Your site's origin, e.g. https://yourname.github.io
//                         (comma-separate several, e.g. add http://localhost:8000 for testing).
//                         When set, requests from any other website are refused.
//
// Set config.js -> aiWorkerUrl and connectWorkerUrl to this Worker's address.

const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_TTS_URL = 'https://texttospeech.googleapis.com/v1/text:synthesize';
const SONOS_TOKEN_URL = 'https://api.sonos.com/login/v3/oauth/access';
const SONOS_API_BASE = 'https://api.ws.sonos.com/control/api/v1';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim().replace(/\/+$/, '')).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': allowed.length ? (allowed.includes(origin) ? origin : allowed[0]) : '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, anthropic-version',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    const pass = async res => new Response((await res.text()) || '{}', { status: res.status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const path = new URL(request.url).pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
    const ROUTES = ['/google/token', '/sonos/token', '/sonos/api', '/tts'];

    // Recipe import and blog feeds: fetch a public web page and hand back its text.
    if (path === '/fetch') {
      if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
      if (allowed.length && !allowed.includes(origin)) return json({ error: 'Origin not allowed' }, 403);
      let target;
      try { target = new URL(new URL(request.url).searchParams.get('url') || ''); } catch (e) { return json({ error: 'bad url' }, 400); }
      if (target.protocol !== 'https:' && target.protocol !== 'http:') return json({ error: 'bad url' }, 400);
      try {
        const res = await fetch(target, {
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/rss+xml,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        });
        const type = res.headers.get('content-type') || '';
        if (type && !/html|xml|rss|atom|text\/plain/i.test(type)) return json({ error: 'not a web page: ' + type }, 415);
        const page = (await res.text()).slice(0, 4000000);
        return new Response(page, { status: res.status, headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8' } });
      } catch (e) {
        return json({ error: 'fetch failed: ' + (e && e.message || e) }, 502);
      }
    }

    // Open the Worker's address in a browser to check it: shows yes/no for each feature, never a value.
    if (request.method === 'GET') {
      if (path !== '/') return json({ error: 'Not found' }, 404);
      return json({
        ok: true,
        ai: !!env.ANTHROPIC_API_KEY,
        googleCalendar: !!env.GOOGLE_CLIENT_SECRET,
        sonos: !!(env.SONOS_CLIENT_ID && env.SONOS_CLIENT_SECRET),
        naturalVoice: !!env.GOOGLE_TTS_API_KEY,
        recipeImport: true,
        originLock: allowed.length ? allowed : 'off (set ALLOWED_ORIGIN)',
      });
    }
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    // Browsers always send Origin on the app's calls; this stops other websites using your keys.
    if (allowed.length && !allowed.includes(origin)) return json({ error: 'Origin not allowed' }, 403);

    const text = await request.text();
    let body = {};
    if (ROUTES.includes(path)) { try { body = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: 'Body must be JSON' }, 400); } }

    try {
      // ---- Google Calendar token swap ----
      if (path === '/google/token') {
        if (!env.GOOGLE_CLIENT_SECRET) return json({ error: 'GOOGLE_CLIENT_SECRET is not set on the Worker' }, 500);
        const form = new URLSearchParams({ client_id: body.client_id || '', client_secret: env.GOOGLE_CLIENT_SECRET, grant_type: body.grant_type || '' });
        if (body.grant_type === 'authorization_code') { form.set('code', body.code || ''); form.set('redirect_uri', body.redirect_uri || ''); }
        else if (body.grant_type === 'refresh_token') form.set('refresh_token', body.refresh_token || '');
        else return json({ error: 'unsupported grant_type' }, 400);
        return pass(await fetch(GOOGLE_TOKEN_URL, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form }));
      }

      // ---- Sonos token swap ----
      if (path === '/sonos/token') {
        if (!env.SONOS_CLIENT_ID || !env.SONOS_CLIENT_SECRET) return json({ error: 'SONOS_CLIENT_ID and SONOS_CLIENT_SECRET must be set on the Worker' }, 500);
        const form = new URLSearchParams({ grant_type: body.grant_type || '' });
        if (body.grant_type === 'authorization_code') { form.set('code', body.code || ''); form.set('redirect_uri', body.redirect_uri || ''); }
        else if (body.grant_type === 'refresh_token') form.set('refresh_token', body.refresh_token || '');
        else return json({ error: 'unsupported grant_type' }, 400);
        return pass(await fetch(SONOS_TOKEN_URL, {
          method: 'POST',
          headers: { 'Authorization': 'Basic ' + btoa(env.SONOS_CLIENT_ID + ':' + env.SONOS_CLIENT_SECRET), 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
          body: form,
        }));
      }

      // ---- Sonos controls (the token belongs to the person's own Sonos account) ----
      if (path === '/sonos/api') {
        const method = String(body.method || 'GET').toUpperCase();
        const p = String(body.path || '');
        if (method !== 'GET' && method !== 'POST') return json({ error: 'method must be GET or POST' }, 400);
        if (!/^\/[A-Za-z0-9_\-\/.:%]*$/.test(p) || p.includes('..') || p.includes('//')) return json({ error: 'bad path' }, 400);
        if (!body.token) return json({ error: 'missing token' }, 401);
        const url = new URL(SONOS_API_BASE + p);
        if (url.origin !== new URL(SONOS_API_BASE).origin || !url.pathname.startsWith('/control/api/v1/')) return json({ error: 'bad path' }, 400);
        return pass(await fetch(url, {
          method,
          headers: { 'Authorization': 'Bearer ' + body.token, 'Content-Type': 'application/json' },
          body: method === 'GET' ? undefined : JSON.stringify(body.body ?? {}),
        }));
      }

      // ---- Natural voice ----
      if (path === '/tts') {
        if (!env.GOOGLE_TTS_API_KEY) return json({ error: 'GOOGLE_TTS_API_KEY is not set on the Worker' }, 500);
        const words = String(body.text || '').slice(0, 4000);
        if (!words) return json({ error: 'missing text' }, 400);
        const voice = /^[a-z]{2}-[A-Z]{2}-[A-Za-z0-9-]+$/.test(body.voice || '') ? body.voice : 'en-US-Neural2-F';
        return pass(await fetch(GOOGLE_TTS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': env.GOOGLE_TTS_API_KEY },
          body: JSON.stringify({ input: { text: words }, voice: { languageCode: voice.slice(0, 5), name: voice }, audioConfig: { audioEncoding: 'MP3' } }),
        }));
      }

      // ---- Claude AI (the app posts to the Worker's own address; any other path counts too) ----
      {
        if (!env.ANTHROPIC_API_KEY) return json({ error: 'No API key configured' }, 401);
        return pass(await fetch(ANTHROPIC_URL, {
          method: 'POST',
          headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': request.headers.get('anthropic-version') || '2023-06-01', 'Content-Type': 'application/json' },
          body: text,
        }));
      }
    } catch (e) {
      return json({ error: 'Worker error: ' + (e && e.message || e) }, 502);
    }
  },
};
