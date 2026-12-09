# Fakta bisnis Samatva

Satu-satunya daftar fakta yang boleh dipakai di teks situs. Yang tidak ada di sini jangan ditulis atau dikarang.
Bila pemilik menjawab pertanyaan terbuka, pindahkan jawabannya ke bagian "Sudah pasti" dan hapus pertanyaannya.

## Sudah pasti (dari pemilik)

**Usaha**
- Merek: Samatva. Konsultan jasa negosiasi hutang untuk **perorangan** dan **perusahaan**.
- Istilah klien (keputusan pemilik, 9 Desember 2026): versi Indonesia memakai **perorangan** dan **perusahaan**,
  bukan "individu" dan "korporasi". Nama layanan: Negosiasi Hutang Perorangan dan Negosiasi Hutang Perusahaan.
  URL lama `/layanan/negosiasi-hutang-individu/` dan `/layanan/negosiasi-hutang-korporasi/` dialihkan (301) lewat
  `public/_redirects`. Versi Inggris tetap "individuals" dan "companies".
- WhatsApp (juga nomor telepon): +62 857-1402-7045. Alamat: Jl. Raya Muchtar, Sawangan Baru, Kec. Sawangan,
  Kota Depok, Jawa Barat 16511 (pemilik, 9 Desember 2026). Berbeda dengan Multitangki dan coverbanserep.id.
  Data ini ada di `src/data/bisnis.ts`.
- Identitas visual mengikuti Panduan Logo Samatva: Hijau Samatva `#0F4C45`, Emas Tujuan `#B8893A`, Pasir
  `#F4F1EA`, Arang `#1C1C1A`, Emas Terang `#D9B46A` (aksen di latar gelap). Judul DM Sans SemiBold, teks isi Inter.
  Emas hanya untuk titik kecil dan penekanan, bukan warna teks panjang.
- Konsep logo "Dari gejolak ke stabil": gelombang menurun (tekanan hutang yang mereda), garis rata (keseimbangan
  setelah negosiasi), titik emas (kesepakatan yang setara bagi debitur dan kreditur).

**Biaya layanan** (Briefing Tarif Layanan revisi, disetujui pemilik 9 Desember 2026; tampil di `/biaya-layanan/`
dan `/en/fees/`, `src/views/FeesView.astro`)
- Konsultasi awal lewat WhatsApp: gratis (perorangan dan perusahaan).
- Perorangan: strategi & analisis dokumen Rp250.000; pendampingan negosiasi Rp2.500.000; total bila memakai
  keduanya Rp2.750.000.
- Perusahaan (tarif standar): strategi & analisis dokumen Rp5.000.000; pendampingan negosiasi Rp15.000.000; total
  Rp20.000.000. Wajib disertai kalimat: "Biaya final dan success fee ditetapkan dalam proposal berdasarkan nilai
  kewajiban, jumlah kreditur, kompleksitas kasus, dan ruang lingkup pendampingan."
- Biaya analisis terpisah dan tetap berlaku setelah analisis selesai; klien bebas bernegosiasi sendiri sesudahnya.
  Biaya pendampingan hanya berlaku bila klien memilih pendampingan. Tidak dikreditkan ke biaya lain.
- Success fee restrukturisasi: 5% dari saldo hutang pokok yang direstrukturisasi dan tercantum dalam kesepakatan
  tertulis dengan kreditur. Ini imbalan atas pekerjaan restrukturisasi, dihitung dari pokok, bukan dari penghematan.
- Success fee penghematan: 10% dari penghematan, yaitu selisih total tagihan (pokok, bunga, denda, biaya) sebelum
  negosiasi dengan total yang disepakati tertulis untuk dibayar. Berlaku untuk perorangan **dan** perusahaan.
- Hutang pokok tidak pernah berkurang; penghematan selalu berasal dari bunga, denda, dan biaya. Jangan menulis
  "pengurangan hutang pokok" atau menjanjikan potongan pokok.
- Kasus gabungan (restrukturisasi + penghematan) mengikuti perjanjian tertulis agar tidak dihitung ganda.
- Kasus kompleks: penawaran khusus setelah evaluasi, tanpa angka paket di situs.
- Tidak ada minimum nilai hutang yang berlaku mutlak; setiap kasus dievaluasi.
- Contoh di situs hanya dua: restrukturisasi pokok Rp100 juta → fee 5% = Rp5 juta; total tagihan Rp100 juta
  (pokok Rp70 juta + bunga, denda, biaya Rp30 juta) dibayar Rp70 juta → penghematan Rp30 juta → fee 10% = Rp3 juta, disertai disclaimer bahwa hasil bergantung pada persetujuan
  kreditur dan tidak dijamin.
- **Jangan ditulis**: minimum hutang dalam angka berapa pun (termasuk Rp40 juta, Rp55 juta, Rp300 juta, Rp400 juta
  dari draf lama); "total biaya maksimal 10%" atau klaim serupa; rentang success fee 5–10% untuk perusahaan
  (draf lama); bagian profitabilitas dan tabel simulasi internal briefing.
- Angka biaya hanya tampil di halaman biaya layanan, tidak di `<title>`, meta description, JSON-LD (tanpa `offers`),
  llms.txt, atau halaman lain (dijaga `tests/dist/pages.test.ts`). Halaman lain cukup menautkan ke halaman biaya.

## Belum dikonfirmasi

Teks situs ditulis hati-hati dengan asumsi di bawah. Biarkan apa adanya, tapi jangan diperkuat, diulang di tempat
baru, atau dijadikan dasar klaim tambahan sebelum pemilik mengonfirmasi.

- Jam operasional (sekarang tertulis Senin–Sabtu 08.00–17.00 WIB, sama dengan dua situs lain).
- Domain final (tes dan contoh memakai `https://samatva.id`).
- Samatva bukan bank, bukan pemberi pinjaman, dan tidak menalangi atau mengambil alih hutang klien.
- Samatva tidak menjamin hasil: keputusan akhir ada pada kreditur. Klien tetap membayar kewajibannya langsung
  ke kreditur sesuai kesepakatan.
- Ruang lingkup kerja: menelaah kondisi keuangan dan seluruh kewajiban, menyusun proposal (restrukturisasi,
  keringanan bunga/denda, perpanjangan tenor, penjadwalan ulang, pelunasan dengan diskon), mendampingi atau
  mewakili klien (dengan kuasa) saat berunding dengan bank, multifinance, atau kreditur lain, dan membantu
  memeriksa isi kesepakatan sebelum ditandatangani.
- Jenis hutang yang ditangani: kartu kredit, KTA, KPR, kredit kendaraan, pinjaman online berizin, kredit usaha
  dan modal kerja, hutang dagang ke supplier.
- Area layanan: seluruh Indonesia, konsultasi jarak jauh; pertemuan tatap muka sesuai kesepakatan.
- Kerahasiaan data klien dijaga dan hanya dipakai untuk menangani perkara klien.
- Samatva tidak menerima pembayaran cicilan atau dana pelunasan dari klien untuk diteruskan ke kreditur.
- Fokus pada negosiasi di luar pengadilan. Bila perkara sudah masuk pengadilan (PKPU, kepailitan, gugatan),
  klien perlu advokat untuk proses persidangan.
- Arti nama: "Samatva berarti keseimbangan dan ketenangan batin" (dipakai di halaman Tentang Kami).
- Naskah copywriting dan SEO dari pemilik (Desember 2026) meminta tinjauan hukum/komplians atas penyebutan
  SLIK OJK, bentuk restrukturisasi, pinjol berizin, perwakilan dengan kuasa, serta PKPU dan kepailitan. Situs
  menulisnya dengan hati-hati; jangan diperkuat sebelum ada konfirmasi.
- Pajak, waktu dan cara pembayaran (penuh di muka atau bertahap), waktu penagihan success fee, perlakuan bila
  kesepakatan dengan kreditur batal atau berubah, dan biaya pihak ketiga (advokat, notaris, appraisal). Situs hanya
  menulis bahwa hal-hal ini mengikuti perjanjian layanan.
- Belum ada data badan hukum, izin, lama berdiri, jumlah klien, tingkat keberhasilan, atau testimoni. **Jangan
  menulis klaim tentang itu**, termasuk persentase potongan hutang (contoh hitungan success fee di halaman biaya
  bukan klaim hasil).

## Gaya bahasa

- Bahasa Indonesia yang sopan ("Anda"), tenang, langsung, tanpa hiperbola, mengikuti kaidah baku (EYD). Versi
  Inggris setara isinya, ejaan Amerika, tanggal "December 8, 2026".
- Nada: menenangkan dan menghormati klien. Hindari kata yang menyalahkan ("gagal bayar karena boros") dan janji
  hasil ("hutang pasti lunas", "pasti disetujui", "potong hutang 70%").
- **Istilah pasar dipertahankan apa adanya**: hutang (bukan "utang", karena istilah ini yang dicari klien),
  debitur, kreditur, restrukturisasi, KTA, KPR, kartu kredit, pinjol (pinjaman online), multifinance, leasing,
  debt collector, tenor, cicilan, denda, bunga, write-off, BI Checking/SLIK OJK, WhatsApp, via, cookie, form.
- Tanpa emoji, tanpa tanda seru beruntun, tanpa "terbaik/nomor 1" atau klaim lain yang tidak ada buktinya.
- Tombol utama: "Konsultasi via WhatsApp".
- Situs tidak memakai formulir. Konsultasi langsung lewat WhatsApp (keputusan pemilik, 8 Desember 2026).
