# samatva.id: aturan kerja untuk Claude Code

Situs Samatva, konsultan jasa negosiasi hutang untuk perorangan dan perusahaan. Dwibahasa ID (`/`) dan EN (`/en/`),
konsultasi langsung lewat WhatsApp (tanpa formulir; pemilik tidak mau ada form di situs).
Astro 7 statis + Tailwind 4 + MDX, di-hosting sebagai static assets di Cloudflare Workers (`wrangler.jsonc`).
Kerangkanya sama dengan repo Coverbanserep dan Multitangki; desainnya berbeda (finansial, mengikuti panduan logo).

## Urutan sumber kebenaran

1. **Tes** (`tests/`) dan skema konten (`src/content.config.ts`): kalau dokumen lain bertentangan, tes yang benar.
2. **`docs/fakta-bisnis.md`**: satu-satunya sumber fakta untuk teks situs. Klaim yang tidak ada di sana jangan ditulis.
3. File ini dan README.

Jangan membuat dokumen rencana, spec, catatan sesi, atau daftar konfirmasi baru di repo. Fakta baru dari pemilik
masuk ke `docs/fakta-bisnis.md`; cara kerja baru masuk ke file ini atau ke skill di `.claude/skills/`.

## Aturan yang paling sering dilanggar

- **Dua bahasa selalu bersamaan.** Setiap perubahan teks, layanan, atau FAQ dilakukan di ID dan EN.
- **Tanpa janji hasil.** Jangan menulis "pasti disetujui", "hutang lunas", persentase potongan, tingkat
  keberhasilan, testimoni, atau biaya jasa di luar yang tercatat di `docs/fakta-bisnis.md`. Keputusan ada pada kreditur;
  klien membayar langsung ke kreditur.
- **Istilah pasar** (hutang, KTA, KPR, pinjol, multifinance, debt collector, dll.) dipertahankan; daftarnya di
  `docs/fakta-bisnis.md` bagian "Gaya bahasa". "Hutang" tidak diganti "utang".
- **Kata kunci utama** tiap halaman (`src/data/kata-kunci.ts`) wajib ada di `<title>`, H1, meta description, dan
  paragraf pembuka. Mengubah salah satunya berarti mengecek kata kuncinya.
- **Angka biaya hanya di halaman Biaya Layanan** (`/biaya-layanan/`, `/en/fees/`, `src/views/FeesView.astro`), sesuai
  `docs/fakta-bisnis.md` bagian "Biaya layanan". Tidak di `<title>`, meta description, halaman lain, atau llms.txt;
  tanpa `offers` di JSON-LD. Jangan menulis minimum hutang atau "total biaya maksimal 10%".
- **Data usaha** (WhatsApp, alamat, jam) hanya di `src/data/bisnis.ts`. Jangan menulis nomor atau alamat langsung.
- **Tanpa formulir.** Konsultasi langsung via WhatsApp (tombol dan kartu `KonsultasiWa`). Jangan menambah form
  kontak, form konsultasi, atau isian data apa pun.
- **Keamanan dan performa**: tanpa atribut `style` inline, tanpa blok `<style>`, tanpa `unsafe-inline`
  (CSP dihasilkan `integrations/headers.ts`); JavaScript < 15 KB gzip per halaman; tanpa embed peta.
- Penanda `TODO-KONFIRMASI` boleh di komentar frontmatter, tapi tidak boleh lolos ke hasil build.
- Font DM Sans (judul) dan Inter (teks) di-subset (`scripts/subset-font.sh`): huruf beraksen di luar Latin dasar
  akan memakai font sistem.

## Desain

Mengikuti panduan logo Samatva: hijau `#0F4C45`, emas `#B8893A`, pasir `#F4F1EA`, arang `#1C1C1A`, emas terang
`#D9B46A`. Motif "dari gejolak ke stabil": gelombang yang mereda menjadi garis rata dan berakhir di titik emas
(`Logo.astro`, `Wave.astro`, kelas `.settle` dan `.kicker` di `global.css`). Logo dan teks gambar share berupa
outline (`scripts/gen-wordmark.py`, `scripts/gen-brand.py`), tidak bergantung pada pemuatan font.

## Peta kode

| Ingin mengubah | File |
|---|---|
| Teks halaman (beranda, layanan, tentang, kontak, privasi, 404, blog index) | `src/views/*View.astro` (objek `copy` berisi `id` dan `en`) |
| Layanan: teks, cakupan, alur, dokumen, FAQ | `src/content/layanan/id/*.md` dan `src/content/layanan/en/*.md` |
| Daftar layanan dan slug ID | `src/lib/content-pure.ts` (`layananKeys`, `slugId`) |
| Artikel | `src/content/blog/{id,en}/*.mdx` |
| Tarif, success fee, ketentuan biaya | `src/views/FeesView.astro` (cocokkan dengan `docs/fakta-bisnis.md`) |
| Kata kunci per halaman | `src/data/kata-kunci.ts` |
| Kartu konsultasi WhatsApp dan sapaan pesan | `src/components/KonsultasiWa.astro`, `src/lib/whatsapp.ts` |
| Label UI bersama (menu, tombol) | `src/i18n/id.ts`, `src/i18n/en.ts`; URL halaman di `src/i18n/routes.ts` |
| SEO, JSON-LD, sitemap, llms.txt, robots | `src/components/Seo.astro`, `src/lib/*.ts` |
| Warna dan gaya | `src/styles/global.css` (token `--color-*`, mode terang/gelap) |
| Logo, favicon, gambar share | `src/components/Logo.astro`, `public/favicon.svg`, `scripts/gen-brand.py` |

`src/pages/` hanya pembungkus tipis yang memanggil view dengan `locale`.

## Perintah

```bash
npm run dev                       # http://localhost:4321
npm test                          # unit (cepat)
npm run test:dist                 # build preview + produksi, cek SEO/CSP/harga/kata kunci/link
npx playwright test --trace off   # e2e, aksesibilitas, responsif (build ulang dist/ dengan fixture)
```

Sebelum menyatakan pekerjaan selesai, jalankan skill `cek-situs`. Jangan bilang "sudah beres" bila tes belum lulus.

## Skill proyek

- `ubah-konten`: mengubah teks halaman, layanan, FAQ, atau gambar.
- `tulis-artikel`: menulis artikel blog baru (ID dan EN).
- `seo-geo`: pedoman SEO dan jawaban AI (judul, JSON-LD, robots, sitemap, IndexNow, cek "kenapa tidak muncul").
- `cek-situs`: verifikasi wajib sebelum commit.

## Infrastruktur

Cloudflare, domain, variabel build, deploy, rollback, dan pemantauan ada di `docs/infrastruktur.md` (strukturnya sama
di semua repo situs pemilik). Domain produksi didefinisikan di `wrangler.jsonc` (`routes`, Custom Domain); jangan
menyalakan lagi `workers_dev`. Bila domain atau Worker berubah, perbarui `wrangler.jsonc`, `SITE_URL` di
`.github/workflows/ci.yml`, dan `docs/infrastruktur.md` bersamaan (dijaga `tests/unit/infrastruktur.test.ts`).

## Git

Commit kecil dengan pesan berbahasa Indonesia yang menjelaskan perubahan untuk pemilik. `dist/` dari
`npm run test:e2e` berisi fixture: jangan di-deploy, deploy selalu lewat `npm run build` di Workers Builds.
