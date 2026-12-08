import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

export const waUrl = (text: string): string => `https://wa.me/${bisnis.waNumber}?text=${encodeURIComponent(text)}`;

/** General enquiry, or an enquiry about one service. */
export function waLink(locale: Locale, serviceName?: string): string {
  const text =
    locale === 'id'
      ? serviceName
        ? `Halo ${bisnis.nama}, saya ingin konsultasi tentang *${serviceName}*.`
        : `Halo ${bisnis.nama}, saya ingin konsultasi tentang hutang saya.`
      : serviceName
        ? `Hello ${bisnis.nama}, I would like a consultation about *${serviceName}*.`
        : `Hello ${bisnis.nama}, I would like a consultation about my debts.`;
  return waUrl(text);
}

export interface KonsultasiInput {
  /** Service the form sits on, e.g. "Negosiasi Hutang Individu". */
  layanan?: string;
  /** Client type label, e.g. "Individu". */
  klien?: string;
  nama?: string;
  /** Company name (business clients only). */
  perusahaan?: string;
  kota?: string;
  /** Debt type labels. */
  jenisHutang?: string[];
  /** Estimated total debt (a range label). */
  total?: string;
  /** Number of creditors (a range label). */
  kreditur?: string;
  /** Payment situation label. */
  kondisi?: string;
  cerita?: string;
}

const clean = (v?: string): string => (v ?? '').replace(/\s+/g, ' ').trim();

/**
 * Pre-filled consultation request: who is asking, then the debt situation in broad strokes. Only ranges and
 * categories, never account numbers; the details are discussed in the chat. Empty optional lines are left out;
 * empty required lines stay as blanks for the client to fill in.
 */
export function waKonsultasiText(locale: Locale, k: KonsultasiInput): string {
  const id = locale === 'id';
  const L = id
    ? {
        hello: `Halo ${bisnis.nama}, saya ingin konsultasi negosiasi hutang.`,
        service: 'Layanan', client: 'Jenis klien', name: 'Nama', company: 'Perusahaan', city: 'Domisili',
        situation: '*Kondisi hutang*', types: 'Jenis hutang', total: 'Perkiraan total hutang',
        creditors: 'Jumlah kreditur', status: 'Kondisi pembayaran', story: 'Cerita singkat',
        close: 'Mohon informasi jadwal konsultasi awal. Terima kasih.',
      }
    : {
        hello: `Hello ${bisnis.nama}, I would like a debt negotiation consultation.`,
        service: 'Service', client: 'Client type', name: 'Name', company: 'Company', city: 'Based in',
        situation: '*Debt situation*', types: 'Types of debt', total: 'Estimated total debt',
        creditors: 'Number of creditors', status: 'Payment situation', story: 'In brief',
        close: 'Please let me know when we can have a first consultation. Thank you.',
      };
  const opt = (label: string, v?: string) => (clean(v) ? [`${label}: ${clean(v)}`] : []);
  return [
    L.hello,
    '',
    ...(k.layanan ? [`*${L.service}: ${clean(k.layanan)}*`] : []),
    `${L.client}: ${clean(k.klien)}`,
    `${L.name}: ${clean(k.nama)}`,
    ...opt(L.company, k.perusahaan),
    `${L.city}: ${clean(k.kota)}`,
    '',
    L.situation,
    `${L.types}: ${(k.jenisHutang ?? []).map(clean).filter(Boolean).join(', ')}`,
    ...opt(L.total, k.total),
    ...opt(L.creditors, k.kreditur),
    `${L.status}: ${clean(k.kondisi)}`,
    ...opt(L.story, k.cerita),
    '',
    L.close,
  ].join('\n');
}

export const waKonsultasiLink = (locale: Locale, k: KonsultasiInput): string => waUrl(waKonsultasiText(locale, k));
