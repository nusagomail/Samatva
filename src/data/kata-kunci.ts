import type { Locale } from '../i18n/ui';
import type { LayananKey } from '../lib/content-pure';

/**
 * Kata kunci utama per halaman (satu per halaman, per bahasa).
 *
 * Aturan: kata kunci utama wajib muncul di <title>, <h1>, meta description,
 * dan paragraf pembuka halaman. Uji `tests/dist/keywords.test.ts` memeriksanya
 * pada hasil build, jadi build gagal diuji bila teks halaman diubah tanpa
 * menyertakan kata kuncinya. Kata kunci pendukung dipakai secara alami di isi.
 */
export interface KataKunci {
  utama: string;
  pendukung: string[];
}

type PerBahasa = Record<Locale, KataKunci>;

export const kataKunciHalaman: Record<'home' | 'services' | 'fees' | 'about' | 'contact' | 'blog' | 'privacy', PerBahasa> = {
  home: {
    id: { utama: 'jasa negosiasi hutang', pendukung: ['konsultan hutang', 'restrukturisasi kredit', 'keringanan cicilan'] },
    en: { utama: 'debt negotiation service', pendukung: ['debt consultant', 'loan restructuring', 'lower repayments'] },
  },
  services: {
    id: { utama: 'layanan negosiasi hutang', pendukung: ['negosiasi hutang perorangan', 'negosiasi hutang perusahaan'] },
    en: { utama: 'debt negotiation services', pendukung: ['personal debt negotiation', 'corporate debt negotiation'] },
  },
  fees: {
    id: { utama: 'biaya konsultasi hutang', pendukung: ['biaya pendampingan negosiasi hutang', 'success fee negosiasi hutang', 'analisis dokumen hutang', 'jasa negosiasi hutang'] },
    en: { utama: 'debt negotiation fees', pendukung: ['debt consultation costs', 'success fee', 'document analysis'] },
  },
  about: {
    id: { utama: 'konsultan negosiasi hutang', pendukung: ['Samatva', 'kesepakatan yang setara'] },
    en: { utama: 'debt negotiation consultancy', pendukung: ['Samatva', 'fair agreements'] },
  },
  contact: {
    id: { utama: 'kontak Samatva', pendukung: ['konsultasi hutang via WhatsApp', 'konsultasi awal'] },
    en: { utama: 'contact Samatva', pendukung: ['debt consultation on WhatsApp', 'first consultation'] },
  },
  blog: {
    id: { utama: 'artikel negosiasi hutang', pendukung: ['panduan mengelola hutang', 'negosiasi dengan kreditur', 'restrukturisasi kredit'] },
    en: { utama: 'debt negotiation articles', pendukung: ['debt management guides', 'negotiating with creditors', 'loan restructuring'] },
  },
  privacy: {
    id: { utama: 'kebijakan privasi Samatva', pendukung: ['WhatsApp', 'cookie'] },
    en: { utama: 'Samatva privacy policy', pendukung: ['WhatsApp', 'cookies'] },
  },
};

export const kataKunciLayanan: Record<LayananKey, PerBahasa> = {
  'personal-debt-negotiation': {
    id: { utama: 'negosiasi hutang perorangan', pendukung: ['negosiasi hutang individu', 'negosiasi hutang kartu kredit', 'keringanan KTA', 'restrukturisasi KPR'] },
    en: { utama: 'personal debt negotiation', pendukung: ['credit card debt negotiation', 'personal loan relief'] },
  },
  'corporate-debt-negotiation': {
    id: { utama: 'negosiasi hutang perusahaan', pendukung: ['negosiasi hutang usaha', 'restrukturisasi kredit perusahaan', 'negosiasi hutang korporasi'] },
    en: { utama: 'corporate debt negotiation', pendukung: ['business loan restructuring', 'company debt negotiation'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'apa-itu-negosiasi-hutang': {
    id: { utama: 'apa itu negosiasi hutang', pendukung: ['negosiasi hutang', 'cara negosiasi hutang', 'negosiasi dengan kreditur'] },
    en: { utama: 'what is debt negotiation', pendukung: ['debt negotiation', 'how to negotiate debt', 'negotiating with creditors'] },
  },
  'restrukturisasi-kredit': {
    id: { utama: 'restrukturisasi kredit', pendukung: ['perpanjangan tenor', 'keringanan bunga'] },
    en: { utama: 'loan restructuring', pendukung: ['longer tenor', 'reduced interest'] },
  },
  'dokumen-konsultasi-hutang': {
    id: { utama: 'dokumen konsultasi hutang', pendukung: ['daftar kreditur', 'kemampuan bayar'] },
    en: { utama: 'debt consultation documents', pendukung: ['list of creditors', 'ability to pay'] },
  },
};
