const THEME_KEYS = ['green', 'greenHover', 'greenTint', 'blue', 'blueTint', 'orange', 'ink', 'muted', 'surface', 'border'];
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000;

const enc = new TextEncoder();

function cors(request) {
  const origin = request.headers.get('Origin') || '';
  const ok = origin === 'https://labrspg.pages.dev' || origin === 'https://promomculab-rspg.pages.dev' || /^http:\/\/localhost(:\d+)?$/.test(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : 'https://labrspg.pages.dev',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Vary': 'Origin'
  };
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  });
}

function b64url(bytes) {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmac(data, secret) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', key, enc.encode(data));
}

function safeEqual(a, b) {
  const x = enc.encode(a || '');
  const y = enc.encode(b || '');
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

async function signToken(env) {
  const payload = b64url(enc.encode(JSON.stringify({ exp: Date.now() + TOKEN_TTL_MS })));
  const sig = b64url(await hmac(payload, env.TOKEN_SECRET));
  return payload + '.' + sig;
}

async function verifyToken(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = b64url(await hmac(payload, env.TOKEN_SECRET));
  if (!safeEqual(sig, expected)) return false;
  try {
    const { exp } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return typeof exp === 'number' && exp > Date.now();
  } catch {
    return false;
  }
}

function rowToTest(r) {
  let prep = [];
  try { prep = JSON.parse(r.prep || '[]'); } catch { prep = []; }
  if (!Array.isArray(prep)) prep = [];
  return {
    id: r.id,
    name: r.name,
    abbr: r.abbr || '',
    group_name: r.group_name,
    definition: r.definition || '',
    prep,
    sort_order: r.sort_order ?? 0,
    active: r.active ? 1 : 0,
    updated_at: r.updated_at || ''
  };
}

function validateTest(body) {
  if (!body || typeof body !== 'object') return 'Body tidak valid';
  const name = String(body.name ?? '').trim();
  const group_name = String(body.group_name ?? '').trim();
  if (!name || !group_name) return 'Nama dan kelompok wajib diisi';
  if (name.length > 120 || group_name.length > 60) return 'Nama/kelompok kepanjangan';
  if (body.abbr != null && String(body.abbr).length > 120) return 'Singkatan kepanjangan';
  if (body.definition != null && String(body.definition).length > 4000) return 'Definisi kepanjangan';
  if (body.prep != null && !Array.isArray(body.prep)) return 'Persiapan harus berupa array';
  if (Array.isArray(body.prep)) {
    for (const p of body.prep) {
      if (!p || typeof p !== 'object' || typeof p.t !== 'string') return 'Item persiapan tidak valid';
      if (p.m != null && String(p.m).length > 4) return 'Penanda tidak valid';
      if (p.t.length > 1000) return 'Teks persiapan kepanjangan';
    }
    if (body.prep.length > 30) return 'Terlalu banyak item persiapan';
  }
  return null;
}

function normalizeTest(body) {
  return {
    name: String(body.name).trim(),
    abbr: String(body.abbr ?? '').trim(),
    group_name: String(body.group_name).trim(),
    definition: String(body.definition ?? '').trim(),
    prep: JSON.stringify((body.prep || []).map((p) => (p.m ? { m: String(p.m), t: String(p.t).trim() } : { t: String(p.t).trim() }))),
    sort_order: Number.isFinite(Number(body.sort_order)) ? Math.trunc(Number(body.sort_order)) : 0,
    active: body.active === 0 || body.active === false || body.active === '0' ? 0 : 1
  };
}

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const headers = cors(request);

  if (method === 'OPTIONS') return new Response(null, { status: 204, headers });

  if (method === 'GET' && path === '/api/tests') {
    const all = url.searchParams.get('all') === '1';
    if (all && !(await verifyToken(request, env))) return json({ error: 'Unauthorized' }, 401, headers);
    const q = all
      ? 'SELECT * FROM tests ORDER BY sort_order ASC, id ASC'
      : 'SELECT * FROM tests WHERE active = 1 ORDER BY sort_order ASC, id ASC';
    const { results } = await env.DB.prepare(q).all();
    return json({ tests: results.map(rowToTest) }, 200, headers);
  }

  if (method === 'GET' && path === '/api/theme') {
    const { results } = await env.DB.prepare('SELECT key, value FROM theme').all();
    const theme = {};
    for (const r of results) theme[r.key] = r.value;
    return json({ theme }, 200, headers);
  }

  if (method === 'POST' && path === '/api/login') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const userOk = safeEqual(String(body.user || ''), env.ADMIN_USER || '');
    const passOk = safeEqual(String(body.pass || ''), env.ADMIN_PASS || '');
    if (!userOk || !passOk || !env.TOKEN_SECRET) return json({ error: 'User atau password salah' }, 401, headers);
    return json({ token: await signToken(env) }, 200, headers);
  }

  const authPaths = path.startsWith('/api/tests') || path === '/api/theme';
  if (authPaths && !(await verifyToken(request, env))) return json({ error: 'Unauthorized' }, 401, headers);

  if (method === 'POST' && path === '/api/tests') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const err = validateTest(body);
    if (err) return json({ error: err }, 400, headers);
    const t = normalizeTest(body);
    const res = await env.DB.prepare(
      'INSERT INTO tests (name, abbr, group_name, definition, prep, sort_order, active, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, datetime(\'now\'))'
    ).bind(t.name, t.abbr, t.group_name, t.definition, t.prep, t.sort_order, t.active).run();
    const row = await env.DB.prepare('SELECT * FROM tests WHERE id = ?').bind(res.meta.last_row_id).first();
    return json({ test: rowToTest(row) }, 201, headers);
  }

  const testMatch = path.match(/^\/api\/tests\/(\d+)$/);
  if (testMatch) {
    const id = Number(testMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
      const err = validateTest(body);
      if (err) return json({ error: err }, 400, headers);
      const t = normalizeTest(body);
      const res = await env.DB.prepare(
        'UPDATE tests SET name = ?, abbr = ?, group_name = ?, definition = ?, prep = ?, sort_order = ?, active = ?, updated_at = datetime(\'now\') WHERE id = ?'
      ).bind(t.name, t.abbr, t.group_name, t.definition, t.prep, t.sort_order, t.active, id).run();
      if (!res.meta.changes) return json({ error: 'Tes tidak ditemukan' }, 404, headers);
      const row = await env.DB.prepare('SELECT * FROM tests WHERE id = ?').bind(id).first();
      return json({ test: rowToTest(row) }, 200, headers);
    }
    if (method === 'DELETE') {
      const res = await env.DB.prepare('DELETE FROM tests WHERE id = ?').bind(id).run();
      if (!res.meta.changes) return json({ error: 'Tes tidak ditemukan' }, 404, headers);
      return json({ ok: true }, 200, headers);
    }
  }

  if (method === 'PUT' && path === '/api/theme') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const theme = body && body.theme;
    if (!theme || typeof theme !== 'object') return json({ error: 'Data warna tidak valid' }, 400, headers);
    const entries = Object.entries(theme);
    for (const [k, v] of entries) {
      if (!THEME_KEYS.includes(k)) return json({ error: 'Kunci warna tidak dikenal: ' + k }, 400, headers);
      if (!/^#[0-9a-fA-F]{6}$/.test(String(v))) return json({ error: 'Format warna harus hex #RRGGBB' }, 400, headers);
    }
    const stmt = env.DB.prepare('INSERT INTO theme (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
    await env.DB.batch(entries.map(([k, v]) => stmt.bind(k, String(v).toUpperCase())));
    const { results } = await env.DB.prepare('SELECT key, value FROM theme').all();
    const saved = {};
    for (const r of results) saved[r.key] = r.value;
    return json({ theme: saved }, 200, headers);
  }

  return json({ error: 'Not found' }, 404, headers);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (e) {
      return json({ error: 'Server error' }, 500, cors(request));
    }
  }
};
