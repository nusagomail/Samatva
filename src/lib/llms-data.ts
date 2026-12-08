import type { Locale } from '../i18n/ui';
import { servicePath } from '../i18n/routes';
import { getLayanan } from './content';
import type { LlmsService } from './llms';

/** Collection entries -> llms service shape. */
export async function loadLlmsServices(locale: Locale): Promise<LlmsService[]> {
  const entries = await getLayanan(locale);
  return entries.map((e) => ({
    nama: e.data.nama,
    ringkasan: e.data.ringkasan,
    path: servicePath(e.data.slug, locale),
    situasi: e.data.situasi,
    jenisHutang: e.data.jenisHutang,
    cakupan: e.data.cakupan,
    proses: e.data.proses,
    body: e.body,
    faq: e.data.faq,
  }));
}
