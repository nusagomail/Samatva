# samatva.id

Situs Samatva, konsultan jasa negosiasi hutang untuk individu dan korporasi, dwibahasa Indonesia (`/`) dan Inggris
(`/en/`). Calon klien mengisi gambaran singkat kondisi hutangnya di form konsultasi, lalu pesan tersusun dan
terkirim lewat WhatsApp (tidak ada data yang dikirim ke server). Dibangun dengan Astro (statis) dan di-hosting di
Cloudflare Workers, dengan kerangka yang sama seperti Coverbanserep dan Multitangki.

- Fakta usaha dan layanan yang boleh dipakai di situs: [docs/fakta-bisnis.md](docs/fakta-bisnis.md)
- Aturan kerja untuk Claude Code dan peta kode: [CLAUDE.md](CLAUDE.md)
- Skill Claude Code di `.claude/skills/`: `ubah-konten`, `tulis-artikel`, `cek-situs`

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev                       # http://localhost:4321
npm run build                     # astro check + build ke dist/ + ikon
npm run preview                   # sajikan dist/ lewat wrangler di http://localhost:8787
```

Gambar share (`src/assets/brand/og.jpg`) dibuat ulang dengan `python3 scripts/gen-brand.py`, font dengan
`scripts/subset-font.sh` (keduanya butuh `pip install fonttools brotli`).

## Pengujian

```bash
npm test                          # unit (vitest)
npm run test:dist                 # build preview + produksi, lalu cek isi dist/
npx playwright test --trace off   # end-to-end, aksesibilitas (axe), responsif
npm audit --omit=dev              # 0 kerentanan high/critical
```

`npx playwright test` membangun `dist/` dengan fixture pengujian; jangan deploy hasil itu secara manual.
Screenshot responsif tersimpan di `test-results/responsive/`.

Lighthouse (target ≥ 95 di semua kategori, LCP < 2 s, CLS < 0,05):

```bash
SITE_URL=https://samatva.id npm run build
npx wrangler dev --port 8787 &
npx lhci autorun                  # laporan di test-results/lhci/
```

GitHub Actions (`.github/workflows/ci.yml`) menjalankan semua tes di atas pada setiap push; job Lighthouse hanya
sebagai saran (tidak menggagalkan workflow).

## SITE_URL dan indeks mesin pencari

`SITE_URL` dibaca saat build (default `http://localhost:4321`). Situs hanya bisa diindeks bila host-nya bukan
`localhost`/`127.0.0.1` dan tidak berakhiran `workers.dev`; selain itu semua halaman `noindex` dan `robots.txt`
memblokir semuanya. Bila `CI` atau `WORKERS_CI` aktif tanpa `SITE_URL`, build sengaja gagal.

## Deploy ke Cloudflare (Workers Builds)

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository** → `nusagomail/Samatva`,
   branch produksi `main`.
2. Build command `npm run build`, deploy command `npx wrangler deploy`.
3. **Build variables** (bukan variabel runtime):
   - `SITE_URL=https://samatva.<subdomain>.workers.dev` (sementara) atau domain final.
   - Jangan pasang `CF_ANALYTICS_TOKEN`: situs ini tidak memakai Cloudflare Web Analytics (Kebijakan Privasi
     menyatakan tanpa analitik).
4. Branch selain `main` otomatis mendapat preview (`"previews": {}` di `wrangler.jsonc`).

## Pindah ke domain sendiri

1. Ubah build variable `SITE_URL` ke domain final, misalnya `https://samatva.id`.
2. Worker → **Settings** → **Domains & Routes** → **Add** → **Custom Domain**.
3. Di `wrangler.jsonc` ubah `"workers_dev": true` menjadi `false` agar tidak ada konten duplikat di `workers.dev`.
4. Redirect `www` → apex (Redirect Rule 301).
5. Redeploy, lalu cek `https://<domain>/robots.txt` berisi `Allow: /`.
6. Daftarkan `https://<domain>/sitemap-index.xml` di Google Search Console dan Bing Webmaster Tools.
