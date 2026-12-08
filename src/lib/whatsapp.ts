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
