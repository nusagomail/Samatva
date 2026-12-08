import type { Locale } from '../i18n/ui';
import type { JenisKlien } from '../lib/content-pure';

/**
 * Pilihan di form konsultasi (src/components/KonsultasiBox.astro). Setiap pilihan punya label ID dan EN;
 * pesan WhatsApp memakai label dalam bahasa halaman. Ubah di sini, bukan di komponen.
 */
export type Label = Record<Locale, string>;

export const jenisKlienLabel: Record<JenisKlien, Label> = {
  individu: { id: 'Individu', en: 'Individual' },
  korporasi: { id: 'Korporasi / badan usaha', en: 'Company / business' },
};

export const jenisHutang: Record<JenisKlien, Label[]> = {
  individu: [
    { id: 'Kartu kredit', en: 'Credit cards' },
    { id: 'KTA', en: 'Personal loans (KTA)' },
    { id: 'KPR', en: 'Mortgage (KPR)' },
    { id: 'Kredit kendaraan', en: 'Vehicle loan' },
    { id: 'Pinjaman online (pinjol)', en: 'Online loans (pinjol)' },
    { id: 'Lainnya', en: 'Other' },
  ],
  korporasi: [
    { id: 'Kredit modal kerja', en: 'Working capital loan' },
    { id: 'Kredit investasi', en: 'Investment loan' },
    { id: 'Leasing / multifinance', en: 'Leasing / multifinance' },
    { id: 'Hutang dagang ke supplier', en: 'Trade debt to suppliers' },
    { id: 'Lainnya', en: 'Other' },
  ],
};

export const totalHutang: Record<JenisKlien, Label[]> = {
  individu: [
    { id: 'Di bawah Rp 50 juta', en: 'Under Rp 50 million' },
    { id: 'Rp 50–200 juta', en: 'Rp 50–200 million' },
    { id: 'Rp 200 juta–1 miliar', en: 'Rp 200 million–1 billion' },
    { id: 'Di atas Rp 1 miliar', en: 'Over Rp 1 billion' },
  ],
  korporasi: [
    { id: 'Di bawah Rp 1 miliar', en: 'Under Rp 1 billion' },
    { id: 'Rp 1–10 miliar', en: 'Rp 1–10 billion' },
    { id: 'Rp 10–50 miliar', en: 'Rp 10–50 billion' },
    { id: 'Di atas Rp 50 miliar', en: 'Over Rp 50 billion' },
  ],
};

export const jumlahKreditur: Label[] = [
  { id: '1', en: '1' },
  { id: '2–3', en: '2–3' },
  { id: '4–5', en: '4–5' },
  { id: 'Lebih dari 5', en: 'More than 5' },
];

export const kondisiBayar: Label[] = [
  { id: 'Masih lancar, tapi mulai berat', en: 'Still paying, but it is getting hard' },
  { id: 'Menunggak kurang dari 3 bulan', en: 'Behind by less than 3 months' },
  { id: 'Menunggak 3 bulan atau lebih', en: 'Behind by 3 months or more' },
  { id: 'Sudah ditagih debt collector atau menerima somasi', en: 'Contacted by debt collectors or served a legal notice' },
];
