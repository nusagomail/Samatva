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

export const kataKunciHalaman: Record<'home' | 'services' | 'about' | 'contact' | 'blog', PerBahasa> = {
  home: {
    id: { utama: 'jasa negosiasi hutang', pendukung: ['konsultan hutang', 'restrukturisasi kredit', 'keringanan cicilan'] },
    en: { utama: 'debt negotiation services', pendukung: ['debt consultant', 'loan restructuring', 'lower repayments'] },
  },
  services: {
    id: { utama: 'layanan negosiasi hutang', pendukung: ['negosiasi hutang individu', 'negosiasi hutang korporasi'] },
    en: { utama: 'debt negotiation support', pendukung: ['personal debt negotiation', 'corporate debt negotiation'] },
  },
  about: {
    id: { utama: 'konsultan negosiasi hutang', pendukung: ['Samatva', 'kesepakatan yang setara'] },
    en: { utama: 'debt negotiation consultancy', pendukung: ['Samatva', 'fair agreements'] },
  },
  contact: {
    id: { utama: 'konsultasi hutang via WhatsApp', pendukung: ['kontak Samatva', 'konsultasi awal'] },
    en: { utama: 'debt consultation on WhatsApp', pendukung: ['contact Samatva', 'first consultation'] },
  },
  blog: {
    id: { utama: 'panduan mengelola hutang', pendukung: ['negosiasi dengan kreditur', 'restrukturisasi kredit'] },
    en: { utama: 'debt management guides', pendukung: ['negotiating with creditors', 'loan restructuring'] },
  },
};

export const kataKunciLayanan: Record<LayananKey, PerBahasa> = {
  'personal-debt-negotiation': {
    id: { utama: 'negosiasi hutang individu', pendukung: ['negosiasi hutang kartu kredit', 'keringanan KTA', 'restrukturisasi KPR'] },
    en: { utama: 'personal debt negotiation', pendukung: ['credit card debt negotiation', 'personal loan relief'] },
  },
  'corporate-debt-negotiation': {
    id: { utama: 'negosiasi hutang korporasi', pendukung: ['restrukturisasi kredit perusahaan', 'negosiasi hutang usaha'] },
    en: { utama: 'corporate debt negotiation', pendukung: ['business loan restructuring', 'company debt negotiation'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'apa-itu-negosiasi-hutang': {
    id: { utama: 'negosiasi hutang', pendukung: ['cara negosiasi hutang', 'negosiasi dengan kreditur'] },
    en: { utama: 'debt negotiation', pendukung: ['how to negotiate debt', 'negotiating with creditors'] },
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
