/**
 * Satu sumber kebenaran untuk data bisnis (NAP). Semua halaman, JSON-LD, llms.txt dan footer membaca dari sini.
 * Nomor WhatsApp dan alamat khusus Samatva (dikonfirmasi pemilik, 9 Desember 2026);
 * jam operasional belum (lihat docs/fakta-bisnis.md).
 */
export const bisnis = {
  nama: 'Samatva',
  waNumber: '6285714027045',
  teleponTampil: '+62 857-1402-7045',
  teleponHref: 'tel:+6285714027045',
  alamat: {
    jalan: 'Jl. Raya Muchtar, Sawangan Baru',
    kecamatan: 'Sawangan',
    kota: 'Depok',
    provinsi: 'Jawa Barat',
    kodePos: '16511',
    negara: 'ID',
  },
  alamatSatuBaris: 'Jl. Raya Muchtar, Sawangan Baru, Kec. Sawangan, Kota Depok, Jawa Barat 16511',
  jam: {
    schema: 'Mo-Sa 08:00-17:00',
    id: 'Senin–Sabtu 08.00–17.00 WIB',
    en: 'Monday–Saturday 08:00–17:00 WIB',
  },
  areaServed: 'Indonesia',
  sameAs: [] as string[],
} as const;
