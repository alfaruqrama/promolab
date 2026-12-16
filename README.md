# Landing Page Laboratorium RS Petrokimia Gresik

Landing page lab (`index.html`, `admin.html`) + API Worker (`worker/`) dengan database Cloudflare D1.

## Struktur

- `index.html` — landing page: Info Lab (dari API, fallback `defaults.js`), Persiapan Lab, Promo Lab, FAQ, Kontak.
- `admin.html` — menu developer: login, CRUD tes lab, edit warna UI.
- `defaults.js` — data bawaan (29 tes, warna, promo) untuk fallback bila API gagal.
- `worker/src/index.js` — API Worker (tests, theme, login).
- `worker/schema.sql` — skema D1 + seed data.
- `worker/wrangler.toml` — konfigurasi Worker + binding D1.

## Deploy (sekali saja)

```bash
wrangler login

# 1. Buat database D1 lalu salin database_id ke worker/wrangler.toml
wrangler d1 create lab-rspg-db

# 2. Isi skema + seed
wrangler d1 execute lab-rspg-db --file=worker/schema.sql --remote

# 3. Set secret admin (pilih user/password sendiri)
wrangler secret put ADMIN_USER --name lab-rspg-api
wrangler secret put ADMIN_PASS --name lab-rspg-api
wrangler secret put TOKEN_SECRET --name lab-rspg-api

# 4. Deploy Worker
cd worker && wrangler deploy
```

Salin URL Worker (`https://lab-rspg-api.fspentum.workers.dev`) ke konstanta `API_BASE` di `index.html` dan `admin.html`, lalu commit + push ke `main` (Cloudflare Pages project `labrspg` auto-deploy ke `https://labrspg.pages.dev/`).

## Update data

Buka `https://labrspg.pages.dev/admin`, login dengan user/password admin:

- Tab **Tes Lab** — tambah/edit/hapus tes (nama, kelompok, definisi awam, persiapan + penanda, urutan, tampil/sembunyi).
- Tab **Warna UI** — ubah 10 warna utama, simpan untuk semua pengunjung.
- Tab **User** — tambah/edit/hapus user admin (password di-hash PBKDF2 di D1). Akun dari secret Worker tetap bisa login.

Admin mengubah database D1; halaman publik mengambil data terbaru saat dibuka.

## Lokal

```bash
cd worker && wrangler dev
```

Buka `index.html` via server statis (mis. `python3 -m http.server`) — bila `API_BASE` kosong/TBD, halaman memakai data bawaan `defaults.js`.
