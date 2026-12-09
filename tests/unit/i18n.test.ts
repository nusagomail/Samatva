import { describe, it, expect } from 'vitest';
import { pagePath, servicePath, blogPath, blogIndexPath, type PageKey } from '../../src/i18n/routes';
import { id } from '../../src/i18n/id';
import { en } from '../../src/i18n/en';
import { t, locales, defaultLocale } from '../../src/i18n/ui';

describe('routes', () => {
  const expected: Record<PageKey, [string, string]> = {
    home: ['/', '/en/'],
    services: ['/layanan/', '/en/services/'],
    fees: ['/biaya-layanan/', '/en/fees/'],
    about: ['/tentang-kami/', '/en/about/'],
    contact: ['/kontak/', '/en/contact/'],
    blog: ['/blog/', '/en/blog/'],
    privacy: ['/kebijakan-privasi/', '/en/privacy-policy/'],
  };
  for (const [key, [i, e]] of Object.entries(expected)) {
    it(`pagePath ${key}`, () => {
      expect(pagePath(key as PageKey, 'id')).toBe(i);
      expect(pagePath(key as PageKey, 'en')).toBe(e);
    });
  }
  it('service/blog paths', () => {
    expect(servicePath('negosiasi-hutang-perorangan', 'id')).toBe('/layanan/negosiasi-hutang-perorangan/');
    expect(servicePath('personal-debt-negotiation', 'en')).toBe('/en/services/personal-debt-negotiation/');
    expect(blogPath('x', 'id')).toBe('/blog/x/');
    expect(blogPath('x', 'en')).toBe('/en/blog/x/');
  });
  it('blogIndexPath', () => {
    expect(blogIndexPath('id', 1)).toBe('/blog/');
    expect(blogIndexPath('id')).toBe('/blog/');
    expect(blogIndexPath('en', 2)).toBe('/en/blog/page/2/');
    expect(blogIndexPath('id', 3)).toBe('/blog/halaman/3/');
  });
});

describe('dictionaries', () => {
  const keys = (o: unknown, p = ''): string[] =>
    Object.entries(o as Record<string, unknown>).flatMap(([k, v]) =>
      typeof v === 'object' && v !== null ? keys(v, `${p}${k}.`) : [`${p}${k}`],
    );
  const strings = (o: unknown): string[] =>
    Object.values(o as Record<string, unknown>).flatMap((v) =>
      typeof v === 'object' && v !== null ? strings(v) : [v as string],
    );
  it('have identical keys', () => {
    expect(keys(en).sort()).toEqual(keys(id).sort());
  });
  it('have no empty strings', () => {
    for (const d of [id, en]) for (const s of strings(d)) expect(s.trim().length).toBeGreaterThan(0);
  });
  it('t() and locale constants', () => {
    expect(t('id')).toBe(id);
    expect(t('en')).toBe(en);
    expect(locales).toEqual(['id', 'en']);
    expect(defaultLocale).toBe('id');
  });
});
