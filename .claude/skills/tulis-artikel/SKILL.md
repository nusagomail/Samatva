---
name: tulis-artikel
description: Gunakan saat menulis atau mengubah artikel blog samatva.id. Membuat pasangan ID dan EN dengan frontmatter yang benar, mendaftarkan kata kunci, memasang link internal, dan memeriksa hasilnya.
---

# Menulis artikel blog

## 1. Rencana

- Tentukan satu kata kunci utama per bahasa dan satu `kunci` pasangan (huruf kecil, tanda hubung), misalnya
  `hutang-kartu-kredit`. Pastikan tidak bertabrakan dengan kata kunci halaman lain di `src/data/kata-kunci.ts`.
- Fakta hanya dari `docs/fakta-bisnis.md` dan pengetahuan umum yang bisa diverifikasi (misalnya ketentuan OJK).
  Artikel bersifat edukatif umum: jangan menulis biaya jasa, jangan mengarang testimoni, angka keberhasilan, atau
  janji hasil, dan jangan memberi nasihat hukum untuk perkara tertentu.

## 2. File

Buat `src/content/blog/id/<slug-id>.mdx` dan `src/content/blog/en/<slug-en>.mdx`. Slug = nama file.

```yaml
---
kunci: hutang-kartu-kredit          # sama persis di ID dan EN
judul: Judul yang memuat kata kunci utama
deskripsi: "50–160 karakter, memuat kata kunci utama."
terbit: 2027-01-15
sampul: ../../../assets/blog/<nama-file>.svg
sampulAlt: Deskripsi isi gambar
tag:
  - panduan
layananTerkait:
  - personal-debt-negotiation
draft: false
---
```

- Paragraf pertama langsung menjawab pertanyaan utama dan memuat kata kunci utama.
- Minimal tiga subjudul `##` (daftar isi muncul otomatis).
- Link internal memakai path lengkap dengan garis miring di akhir: `/layanan/negosiasi-hutang-perorangan/`,
  `/en/services/personal-debt-negotiation/`, `/blog/<slug>/`. Link artikel ID ke halaman ID, artikel EN ke halaman EN.
- Video: `import YouTube from '../../../components/YouTube.astro';` lalu
  `<YouTube id="XXXXXXXXXXX" title="..." locale="id" />`.
- Sampul: SVG ilustrasi bergaya logo (hijau #0F4C45, pasir #F4F1EA, emas #B8893A) atau JPG di
  `src/assets/blog/`. Satu gambar boleh dipakai kedua bahasa.

## 3. Kata kunci

Tambahkan entri di `kataKunciArtikel` (`src/data/kata-kunci.ts`) dengan kunci yang sama dengan `kunci` artikel:

```ts
'hutang-kartu-kredit': {
  id: { utama: '...', pendukung: ['...'] },
  en: { utama: '...', pendukung: ['...'] },
},
```

Kata kunci utama wajib ada di `judul`, H1 (otomatis dari `judul`), `deskripsi`, dan paragraf pertama.

## 4. Selesai

Jalankan skill `cek-situs`. Tes `keywords.test.ts` dan `links.test.ts` sering menangkap kesalahan di sini.
