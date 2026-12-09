---
name: ubah-konten
description: Gunakan saat mengubah teks, judul, FAQ, ruang lingkup layanan, kartu konsultasi WhatsApp, atau gambar di situs samatva.id (beranda, halaman layanan, tentang, kontak, privasi). Memastikan ID dan EN berubah bersamaan, kata kunci tetap terpenuhi, dan tidak ada klaim baru di luar docs/fakta-bisnis.md.
---

# Mengubah konten situs

## 1. Sebelum menulis

1. Baca `docs/fakta-bisnis.md`. Klaim yang tidak tercantum di sana jangan ditulis. Kalau permintaan pemilik membawa
   fakta baru, tambahkan dulu fakta itu ke bagian "Sudah pasti" (atau pindahkan dari "Belum dikonfirmasi").
2. Cari lokasi teksnya (lihat "Peta kode" di `CLAUDE.md`). Teks halaman ada di objek `copy` di
   `src/views/<Nama>View.astro`. Teks layanan ada di `src/content/layanan/{id,en}/*.md`.
3. Buka kata kunci halaman itu di `src/data/kata-kunci.ts`.

## 2. Saat menulis

- Ubah **hanya** yang diminta. Jangan memoles kalimat di sekitarnya.
- Ubah versi **ID dan EN** dalam langkah yang sama, dengan isi setara (bukan terjemahan kata per kata).
- Kalau `title`, `h1`/`judul`, `description`/`deskripsiMeta`, atau paragraf pembuka (`lead`/`pembuka[0]`) berubah,
  kata kunci utama harus tetap ada di keempatnya. Kalau tidak bisa, ubah kata kuncinya di `kata-kunci.ts`
  untuk kedua bahasa, dengan persetujuan pemilik.
- Meta description: 50–160 karakter. `ringkasan` layanan: maksimal 320 karakter. FAQ layanan: 3–12 butir.
- Nada menenangkan, tanpa menyalahkan klien, tanpa janji hasil ("pasti disetujui", "hutang lunas", persentase
  potongan). Keputusan akhir selalu ada pada kreditur.
- Pertahankan istilah pasar yang tercantum di `docs/fakta-bisnis.md` (bagian "Gaya bahasa"), termasuk "hutang".
- YAML: beri tanda kutip pada nilai yang mengandung titik dua.

## 3. Kasus khusus

**Biaya jasa.** Tarif dan ketentuannya ada di `docs/fakta-bisnis.md` bagian "Biaya layanan" dan hanya tampil di
`src/views/FeesView.astro` (`/biaya-layanan/`, `/en/fees/`). Ubah tarif hanya atas permintaan pemilik: perbarui
fakta-bisnis dulu, lalu FeesView (ID dan EN), lalu tes tarif di `tests/dist/pages.test.ts`. Halaman lain cukup
menautkan ke halaman biaya, tanpa angka.

**Konsultasi WhatsApp.** Situs tidak memakai formulir (keputusan pemilik). Daftar "yang bisa diceritakan" ada di
`src/components/KonsultasiWa.astro`; sapaan pesan WhatsApp di `src/lib/whatsapp.ts` (perbarui
`tests/unit/whatsapp.test.ts` dan `tests/e2e/services.spec.ts` bila kalimatnya berubah).

**Gambar.** Gambar Open Graph dibuat oleh `python3 scripts/gen-brand.py` ke `src/assets/brand/og.jpg`. Sampul
artikel ada di `src/assets/blog/`. Logo ada di `src/components/Logo.astro` dan `public/favicon.svg`; ikuti panduan
logo (gelombang menurun, garis rata, titik emas).

**Data usaha** (WhatsApp, alamat, jam). Ubah hanya di `src/data/bisnis.ts`.

**Halaman baru.** Tambahkan kunci di `src/i18n/routes.ts`, view baru di `src/views/`, dua pembungkus di
`src/pages/` (ID dan EN), dan kata kunci di `kataKunciHalaman`. Tes `builds all 17 core pages` perlu diperbarui.

**Layanan baru.** Tambahkan kunci di `layananKeys` dan `slugId` (`src/lib/content-pure.ts`), dua file di
`src/content/layanan/`, kata kunci di `kataKunciLayanan`, dan perbarui daftar di `tests/dist/pages.test.ts`.

## 4. Selesai

Jalankan skill `cek-situs`. Tulis ringkasan perubahan dalam bahasa yang dimengerti pemilik.
