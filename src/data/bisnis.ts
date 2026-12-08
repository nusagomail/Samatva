/**
 * Satu sumber kebenaran untuk data bisnis (NAP). Semua halaman, JSON-LD, llms.txt dan footer membaca dari sini.
 * Nomor WhatsApp dan alamat sama dengan Multitangki dan coverbanserep.id (dikonfirmasi pemilik);
 * jam operasional belum (lihat docs/fakta-bisnis.md).
 */
export const bisnis = {
  nama: 'Samatva',
  waNumber: '6285186800193',
  teleponTampil: '+62 851-8680-0193',
  teleponHref: 'tel:+6285186800193',
  alamat: {
    jalan: 'Jl. Intan 1, Cidokom',
    kecamatan: 'Gunung Sindur',
    kabupaten: 'Kabupaten Bogor',
    provinsi: 'Jawa Barat',
    negara: 'ID',
  },
  alamatSatuBaris: 'Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat',
  jam: {
    schema: 'Mo-Sa 08:00-17:00',
    id: 'Senin–Sabtu 08.00–17.00 WIB',
    en: 'Monday–Saturday 08:00–17:00 WIB',
  },
  areaServed: 'Indonesia',
  sameAs: [] as string[],
} as const;
