import { id } from './id';
import { en } from './en';
import type { Dict } from './id';

export type Locale = 'id' | 'en';
export const locales: readonly Locale[] = ['id', 'en'];
export const defaultLocale = 'id' as const;

const dicts: Record<Locale, Dict> = { id, en };
export const t = (locale: Locale): Dict => dicts[locale];
export type { Dict };
