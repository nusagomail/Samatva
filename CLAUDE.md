# samatva.id: aturan kerja untuk Claude Code

Situs Samatva, konsultan jasa negosiasi hutang untuk individu dan korporasi. Dwibahasa ID (`/`) dan EN (`/en/`),
konsultasi awal lewat WhatsApp (form konsultasi menyusun pesan WhatsApp; tidak ada data yang dikirim ke server).
Astro 7 statis + Tailwind 4 + MDX, di-hosting sebagai static assets di Cloudflare Workers (`wrangler.jsonc`).
Kerangkanya sama dengan repo Coverbanserep dan Multitangki; desainnya berbeda (finansial, mengikuti panduan logo).

## Urutan sumber kebenaran

1. **Tes** (`tests/`) dan skema konten (`src/content.config.ts`): kalau dokumen lain bertentangan, tes yang benar.
2. **`docs/fakta-bisnis.md`**: satu-satunya sumber fakta untuk teks situs. Klaim yang tidak ada di sana jangan ditulis.
3. File ini dan README.

Jangan membuat dokumen rencana, spec, catatan sesi, atau daftar konfirmasi baru di repo. Fakta baru dari pemilik
masuk ke `docs/fakta-bisnis.md`; cara kerja baru masuk ke file ini atau ke skill di `.claude/skills/`.

## Aturan yang paling sering dilanggar

- **Dua bahasa selalu bersamaan.** Setiap perubahan teks, layanan, FAQ, atau pilihan form dilakukan di ID dan EN.
- **Tanpa janji hasil.** Jangan menulis "pasti disetujui", "hutang lunas", persentase potongan, tingkat
  keberhasilan, testimoni, atau biaya jasa sebelum ada di `docs/fakta-bisnis.md`. Keputusan ada pada kreditur;
  klien membayar langsung ke kreditur.
- **Istilah pasar** (hutang, KTA, KPR, pinjol, multifinance, debt collector, dll.) dipertahankan; daftarnya di
  `docs/fakta-bisnis.md` bagian "Gaya bahasa". "Hutang" tidak diganti "utang".
- **Kata kunci utama** tiap halaman (`src/data/kata-kunci.ts`) wajib ada di `<title>`, H1, meta description, dan
  paragraf pembuka. Mengubah salah satunya berarti mengecek kata kuncinya.
- **Tanpa angka rupiah** di halaman dan tanpa `offers` di JSON-LD: situs belum menampilkan biaya.
- **Data usaha** (WhatsApp, alamat, jam) hanya di `src/data/bisnis.ts`. Jangan menulis nomor atau alamat langsung.
- **Form konsultasi** hanya meminta rentang dan kategori. Jangan menambah isian nomor rekening, nomor kartu,
  NIK, atau data sensitif lain.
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
| Kata kunci per halaman | `src/data/kata-kunci.ts` |
| Pilihan form konsultasi | `src/data/konsultasi.ts` |
| Form konsultasi dan pesan WhatsApp | `src/components/KonsultasiBox.astro`, `src/lib/whatsapp.ts` |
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

- `ubah-konten`: mengubah teks halaman, layanan, FAQ, pilihan form, atau gambar.
- `tulis-artikel`: menulis artikel blog baru (ID dan EN).
- `cek-situs`: verifikasi wajib sebelum commit.

## Git

Commit kecil dengan pesan berbahasa Indonesia yang menjelaskan perubahan untuk pemilik. `dist/` dari
`npm run test:e2e` berisi fixture: jangan di-deploy, deploy selalu lewat `npm run build` di Workers Builds.
