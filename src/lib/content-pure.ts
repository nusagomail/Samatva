import { locales, type Locale } from '../i18n/ui';

/** Service keys; the English slug equals the key. */
export const layananKeys = [
  'personal-debt-negotiation',
  'corporate-debt-negotiation',
] as const;
export type LayananKey = (typeof layananKeys)[number];

/** Who a service is for; the WhatsApp consultation card uses it to tailor its checklist. */
export const jenisKlienList = ['individu', 'korporasi'] as const;
export type JenisKlien = (typeof jenisKlienList)[number];

export const slugId: Record<LayananKey, string> = {
  'personal-debt-negotiation': 'negosiasi-hutang-perorangan',
  'corporate-debt-negotiation': 'negosiasi-hutang-perusahaan',
};

export const POSTS_PER_PAGE = 9;

export const localeOf = (entryId: string): Locale => {
  const prefix = entryId.split('/')[0];
  const found = locales.find((l) => l === prefix);
  if (!found) throw new Error(`Entry "${entryId}" is not under a locale folder (id/ or en/)`);
  return found;
};

export interface PairInput {
  kunci?: string;
  locale: Locale;
  slug: string;
}

/**
 * Validates translation pairing and slug uniqueness. Returns error messages.
 * `required`: every kunci must exist in all locales.
 * `layanan` (defaults to `required`): enforce service slug rules (ID = slugId[kunci], EN = kunci).
 */
export function checkPairs(entries: PairInput[], required: boolean, layanan = required): string[] {
  const errors: string[] = [];
  const seenKunci = new Map<string, Set<Locale>>();
  const seenSlug = new Map<string, string>();

  for (const e of entries) {
    const slugKey = `${e.locale}:${e.slug}`;
    if (seenSlug.has(slugKey)) errors.push(`Duplicate slug "${e.slug}" in locale ${e.locale}`);
    seenSlug.set(slugKey, e.kunci ?? '');

    if (e.kunci) {
      const set = seenKunci.get(e.kunci) ?? new Set<Locale>();
      if (set.has(e.locale)) errors.push(`Duplicate kunci "${e.kunci}" in locale ${e.locale}`);
      set.add(e.locale);
      seenKunci.set(e.kunci, set);

      if (layanan) {
        const expected = e.locale === 'id' ? slugId[e.kunci as LayananKey] : e.kunci;
        if (e.slug !== expected) {
          errors.push(`Slug for "${e.kunci}" (${e.locale}) must be "${expected}", got "${e.slug}"`);
        }
      }
    }
  }

  if (required) {
    for (const [kunci, set] of seenKunci) {
      for (const l of locales) {
        if (!set.has(l)) errors.push(`Entry "${kunci}" is missing locale ${l}`);
      }
    }
  }
  return errors;
}
