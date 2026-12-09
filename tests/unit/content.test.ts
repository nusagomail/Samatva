import { describe, it, expect } from 'vitest';
import { checkPairs, localeOf, layananKeys, slugId } from '../../src/lib/content-pure';

describe('localeOf', () => {
  it('derives locale from entry id prefix', () => {
    expect(localeOf('id/negosiasi-hutang-perorangan')).toBe('id');
    expect(localeOf('en/personal-debt-negotiation')).toBe('en');
  });
  it('throws on unknown prefix', () => {
    expect(() => localeOf('fr/x')).toThrow();
  });
});

describe('slugId', () => {
  it('has a distinct slug for every key', () => {
    for (const k of layananKeys) expect(slugId[k]).toBeTruthy();
    expect(new Set(Object.values(slugId)).size).toBe(layananKeys.length);
  });
});

describe('checkPairs', () => {
  it('accepts a complete pair', () => {
    expect(
      checkPairs(
        [
          { kunci: 'personal-debt-negotiation', locale: 'id', slug: 'negosiasi-hutang-perorangan' },
          { kunci: 'personal-debt-negotiation', locale: 'en', slug: 'personal-debt-negotiation' },
        ],
        true,
      ),
    ).toEqual([]);
  });
  it('reports missing translation when required', () => {
    expect(
      checkPairs([{ kunci: 'personal-debt-negotiation', locale: 'id', slug: 'negosiasi-hutang-perorangan' }], true)[0],
    ).toMatch(/personal-debt-negotiation.*en/);
  });
  it('allows single-language when not required', () => {
    expect(checkPairs([{ kunci: 'x', locale: 'id', slug: 'a' }], false)).toEqual([]);
  });
  it('reports duplicate slug in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's' }, { kunci: 'b', locale: 'id', slug: 's' }], false)[0],
    ).toMatch(/slug.*s/);
  });
  it('reports duplicate kunci in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's1' }, { kunci: 'a', locale: 'id', slug: 's2' }], false)[0],
    ).toMatch(/kunci.*a/);
  });
  it('enforces service slug rules', () => {
    const errs = checkPairs(
      [
        { kunci: 'corporate-debt-negotiation', locale: 'id', slug: 'salah' },
        { kunci: 'corporate-debt-negotiation', locale: 'en', slug: 'salah-en' },
      ],
      true,
      true,
    );
    expect(errs.length).toBe(2);
  });
});
