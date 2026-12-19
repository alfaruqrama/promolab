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

const PBKDF2_ITER = 100000;

function toB64(buf) {
  let s = '';
  for (const b of new Uint8Array(buf)) s += String.fromCharCode(b);
  return btoa(s);
}

function fromB64(str) {
  const bin = atob(str);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hashPassword(pass, saltB64, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromB64(saltB64), iterations, hash: 'SHA-256' },
    key,
    256
  );
  return toB64(bits);
}

async function makePasswordHash(pass) {
  const salt = toB64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(pass, salt, PBKDF2_ITER);
  return 'pbkdf2$' + PBKDF2_ITER + '$' + salt + '$' + hash;
}

async function verifyPassword(pass, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
  const iterations = Number(parts[1]);
  if (!iterations || iterations < 10000) return false;
  const hash = await hashPassword(pass, parts[2], iterations);
  return safeEqual(hash, parts[3]);
}

function validateUser(body, requirePass) {
  if (!body || typeof body !== 'object') return 'Body tidak valid';
  const username = String(body.username ?? '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) return 'User 3-40 karakter: huruf kecil, angka, titik, garis bawah, atau strip';
  if (requirePass || body.pass) {
    const pass = String(body.pass ?? '');
    if (requirePass && !pass.length) return 'Password wajib diisi';
    if (pass.length > 200) return 'Password maksimal 200 karakter';
  }
  return null;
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
    prep: JSON.stringify((body.prep || []).map((p) => { const m = p.m === '†' ? '!' : (p.m ? String(p.m) : ''); return m ? { m, t: String(p.t).trim() } : { t: String(p.t).trim() }; })),
    sort_order: Number.isFinite(Number(body.sort_order)) ? Math.trunc(Number(body.sort_order)) : 0,
    active: body.active === 0 || body.active === false || body.active === '0' ? 0 : 1
  };
}

function rowToPromo(r) {
  let items = [];
  try { items = JSON.parse(r.items || '[]'); } catch { items = []; }
  if (!Array.isArray(items)) items = [];
  return {
    id: r.id,
    name: r.name,
    badge: r.badge || '',
    price: r.price || '',
    old: r.old || '',
    items: items.map(String),
    img: r.img || '',
    sort_order: r.sort_order ?? 0,
    active: r.active ? 1 : 0,
    updated_at: r.updated_at || ''
  };
}

function validatePromo(body) {
  if (!body || typeof body !== 'object') return 'Body tidak valid';
  const name = String(body.name ?? '').trim();
  if (!name) return 'Nama paket wajib diisi';
  if (name.length > 160) return 'Nama paket kepanjangan';
  for (const [key, limit] of [['badge', 80], ['price', 80], ['old', 80], ['img', 500]]) {
    if (body[key] != null && String(body[key]).length > limit) return key + ' kepanjangan';
  }
  if (body.items != null) {
    if (!Array.isArray(body.items)) return 'Item harus berupa array';
    if (body.items.length > 40) return 'Terlalu banyak item';
    for (const it of body.items) {
      if (typeof it !== 'string' || it.length > 200) return 'Item tidak valid';
    }
  }
  return null;
}

function normalizePromo(body) {
  return {
    name: String(body.name).trim(),
    badge: String(body.badge ?? '').trim(),
    price: String(body.price ?? '').trim(),
    old: String(body.old ?? '').trim(),
    items: JSON.stringify((body.items || []).map((s) => String(s).trim()).filter(Boolean)),
    img: String(body.img ?? '').trim(),
    sort_order: Number.isFinite(Number(body.sort_order)) ? Math.trunc(Number(body.sort_order)) : 0,
    active: body.active === 0 || body.active === false || body.active === '0' ? 0 : 1
  };
}

const POSTER_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const POSTER_PATH_PREFIX = '/api/poster/';

function posterKeyFromImg(img) {
  const s = String(img || '');
  return s.startsWith(POSTER_PATH_PREFIX) ? s.slice(POSTER_PATH_PREFIX.length) : '';
}

async function deletePoster(env, img) {
  const key = posterKeyFromImg(img);
  if (key) {
    try { await env.DB.prepare('DELETE FROM posters WHERE key = ?').bind(key).run(); } catch {}
  }
}

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const headers = cors(request);

  if (method === 'OPTIONS') return new Response(null, { status: 204, headers });

  if (method === 'GET' && path.startsWith(POSTER_PATH_PREFIX)) {
    const key = path.slice(POSTER_PATH_PREFIX.length);
    if (!/^[A-Za-z0-9._-]+$/.test(key)) return json({ error: 'Not found' }, 404, headers);
    const row = await env.DB.prepare('SELECT mime, data FROM posters WHERE key = ?').bind(key).first();
    if (!row) return json({ error: 'Not found' }, 404, headers);
    const out = new Headers(headers);
    out.set('Content-Type', row.mime || 'application/octet-stream');
    out.set('Cache-Control', 'public, max-age=31536000, immutable');
    return new Response(new Uint8Array(row.data), { headers: out });
  }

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
    const user = String(body.user || '');
    const pass = String(body.pass || '');
    let ok = false;
    if (env.ADMIN_USER && safeEqual(user, env.ADMIN_USER) && safeEqual(pass, env.ADMIN_PASS || '')) {
      ok = true;
    } else {
      const row = await env.DB.prepare('SELECT username, pass_hash FROM users WHERE username = ?')
        .bind(user.trim().toLowerCase()).first();
      if (row && row.pass_hash) ok = await verifyPassword(pass, row.pass_hash);
    }
    if (!ok || !env.TOKEN_SECRET) return json({ error: 'User atau password salah' }, 401, headers);
    return json({ token: await signToken(env), user: user.trim().toLowerCase() || env.ADMIN_USER }, 200, headers);
  }

  const publicPromos = method === 'GET' && path === '/api/promos' && url.searchParams.get('all') !== '1';
  const authPaths = path.startsWith('/api/tests') || path.startsWith('/api/users') || path.startsWith('/api/promos') || path === '/api/theme';
  if (authPaths && !publicPromos && !(await verifyToken(request, env))) return json({ error: 'Unauthorized' }, 401, headers);

  if (method === 'GET' && path === '/api/promos') {
    const all = url.searchParams.get('all') === '1';
    const q = all
      ? 'SELECT * FROM promos ORDER BY sort_order ASC, id ASC'
      : 'SELECT * FROM promos WHERE active = 1 ORDER BY sort_order ASC, id ASC';
    const { results } = await env.DB.prepare(q).all();
    return json({ promos: results.map(rowToPromo) }, 200, headers);
  }

  if (method === 'POST' && path === '/api/promos/upload') {
    let form;
    try { form = await request.formData(); } catch { return json({ error: 'Upload tidak valid' }, 400, headers); }
    const file = form.get('file');
    if (!file || typeof file === 'string') return json({ error: 'File poster wajib dipilih' }, 400, headers);
    const ext = POSTER_TYPES[file.type];
    if (!ext) return json({ error: 'Format poster harus JPG, PNG, atau WebP' }, 400, headers);
    if (file.size > 1.5 * 1024 * 1024) return json({ error: 'Ukuran poster maksimal 1,5 MB' }, 400, headers);
    const rand = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, '0')).join('');
    const key = 'p-' + Date.now() + '-' + rand + '.' + ext;
    const bytes = new Uint8Array(await file.arrayBuffer());
    await env.DB.prepare('INSERT INTO posters (key, mime, size, data) VALUES (?, ?, ?, ?)')
      .bind(key, file.type, bytes.length, bytes).run();
    return json({ path: POSTER_PATH_PREFIX + key }, 201, headers);
  }

  if (method === 'PUT' && path === '/api/promos/order') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const ids = body && Array.isArray(body.ids) ? body.ids : null;
    if (!ids || !ids.every((id) => Number.isInteger(id))) return json({ error: 'Urutan tidak valid' }, 400, headers);
    const stmt = env.DB.prepare('UPDATE promos SET sort_order = ?, updated_at = datetime(\'now\') WHERE id = ?');
    if (ids.length) await env.DB.batch(ids.map((id, i) => stmt.bind((i + 1) * 10, id)));
    return json({ ok: true }, 200, headers);
  }

  if (method === 'POST' && path === '/api/promos') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const err = validatePromo(body);
    if (err) return json({ error: err }, 400, headers);
    const p = normalizePromo(body);
    const res = await env.DB.prepare(
      'INSERT INTO promos (name, badge, price, old, items, img, sort_order, active, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime(\'now\'))'
    ).bind(p.name, p.badge, p.price, p.old, p.items, p.img, p.sort_order, p.active).run();
    const row = await env.DB.prepare('SELECT * FROM promos WHERE id = ?').bind(res.meta.last_row_id).first();
    return json({ promo: rowToPromo(row) }, 201, headers);
  }

  const promoMatch = path.match(/^\/api\/promos\/(\d+)$/);
  if (promoMatch) {
    const id = Number(promoMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
      const err = validatePromo(body);
      if (err) return json({ error: err }, 400, headers);
      const oldRow = await env.DB.prepare('SELECT * FROM promos WHERE id = ?').bind(id).first();
      if (!oldRow) return json({ error: 'Promo tidak ditemukan' }, 404, headers);
      const p = normalizePromo(body);
      const res = await env.DB.prepare(
        'UPDATE promos SET name = ?, badge = ?, price = ?, old = ?, items = ?, img = ?, sort_order = ?, active = ?, updated_at = datetime(\'now\') WHERE id = ?'
      ).bind(p.name, p.badge, p.price, p.old, p.items, p.img, p.sort_order, p.active, id).run();
      if (!res.meta.changes) return json({ error: 'Promo tidak ditemukan' }, 404, headers);
      if (posterKeyFromImg(oldRow.img) && posterKeyFromImg(oldRow.img) !== posterKeyFromImg(p.img)) await deletePoster(env, oldRow.img);
      const row = await env.DB.prepare('SELECT * FROM promos WHERE id = ?').bind(id).first();
      return json({ promo: rowToPromo(row) }, 200, headers);
    }
    if (method === 'DELETE') {
      const oldRow = await env.DB.prepare('SELECT * FROM promos WHERE id = ?').bind(id).first();
      const res = await env.DB.prepare('DELETE FROM promos WHERE id = ?').bind(id).run();
      if (!res.meta.changes) return json({ error: 'Promo tidak ditemukan' }, 404, headers);
      if (oldRow) await deletePoster(env, oldRow.img);
      return json({ ok: true }, 200, headers);
    }
  }

  if (method === 'GET' && path === '/api/users') {
    const { results } = await env.DB.prepare('SELECT id, username, created_at, updated_at FROM users ORDER BY id ASC').all();
    return json({ users: results }, 200, headers);
  }

  if (method === 'POST' && path === '/api/users') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
    const err = validateUser(body, true);
    if (err) return json({ error: err }, 400, headers);
    const username = String(body.username).trim().toLowerCase();
    const exists = await env.DB.prepare('SELECT id FROM users WHERE username = ?').bind(username).first();
    if (exists) return json({ error: 'User sudah ada' }, 409, headers);
    const hash = await makePasswordHash(String(body.pass));
    const res = await env.DB.prepare(
      'INSERT INTO users (username, pass_hash, created_at, updated_at) VALUES (?, ?, datetime(\'now\'), datetime(\'now\'))'
    ).bind(username, hash).run();
    return json({ user: { id: res.meta.last_row_id, username } }, 201, headers);
  }

  const userMatch = path.match(/^\/api\/users\/(\d+)$/);
  if (userMatch) {
    const id = Number(userMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Body tidak valid' }, 400, headers); }
      const err = validateUser(body, false);
      if (err) return json({ error: err }, 400, headers);
      const username = String(body.username).trim().toLowerCase();
      const clash = await env.DB.prepare('SELECT id FROM users WHERE username = ? AND id <> ?').bind(username, id).first();
      if (clash) return json({ error: 'User sudah ada' }, 409, headers);
      let res;
      if (body.pass) {
        const hash = await makePasswordHash(String(body.pass));
        res = await env.DB.prepare(
          'UPDATE users SET username = ?, pass_hash = ?, updated_at = datetime(\'now\') WHERE id = ?'
        ).bind(username, hash, id).run();
      } else {
        res = await env.DB.prepare(
          'UPDATE users SET username = ?, updated_at = datetime(\'now\') WHERE id = ?'
        ).bind(username, id).run();
      }
      if (!res.meta.changes) return json({ error: 'User tidak ditemukan' }, 404, headers);
      return json({ user: { id, username } }, 200, headers);
    }
    if (method === 'DELETE') {
      const res = await env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id).run();
      if (!res.meta.changes) return json({ error: 'User tidak ditemukan' }, 404, headers);
      return json({ ok: true }, 200, headers);
    }
  }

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
