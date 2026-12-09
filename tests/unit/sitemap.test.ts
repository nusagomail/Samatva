import { describe, it, expect } from 'vitest';
import { alternateGroups, readBlogMeta, sitemapLinks } from '../../src/lib/sitemap-alternates';

const site = new URL('https://samatva.id');

describe('sitemap alternates', () => {
  const groups = alternateGroups([
    { locale: 'id', slug: 'artikel-a', kunci: 'a' },
    { locale: 'en', slug: 'article-a', kunci: 'a' },
    { locale: 'id', slug: 'hanya-id' },
  ]);
  const links = (p: string) => sitemapLinks(new URL(p, site).href, site, groups);

  it('pairs services by slugId with hreflang id/en/x-default', () => {
    expect(links('/layanan/negosiasi-hutang-perorangan/')).toEqual([
      { lang: 'id', url: 'https://samatva.id/layanan/negosiasi-hutang-perorangan/' },
      { lang: 'en', url: 'https://samatva.id/en/services/personal-debt-negotiation/' },
      { lang: 'x-default', url: 'https://samatva.id/layanan/negosiasi-hutang-perorangan/' },
    ]);
    expect(links('/en/services/personal-debt-negotiation/')?.[0]?.url).toBe('https://samatva.id/layanan/negosiasi-hutang-perorangan/');
  });
  it('pairs static pages with different slugs', () => {
    expect(links('/en/privacy-policy/')?.map((l) => l.url)).toContain('https://samatva.id/kebijakan-privasi/');
    expect(links('/tentang-kami/')?.map((l) => l.url)).toContain('https://samatva.id/en/about/');
  });
  it('pairs blog posts by kunci, skips unpaired posts', () => {
    expect(links('/blog/artikel-a/')?.map((l) => l.url)).toContain('https://samatva.id/en/blog/article-a/');
    expect(links('/blog/hanya-id/')).toBeUndefined();
  });
  it('pairs blog pagination only when both locales have the page', () => {
    expect(links('/blog/halaman/2/')).toBeUndefined();
    const many = alternateGroups(
      Array.from({ length: 20 }, (_, i) => [
        { locale: 'id' as const, slug: `a${i}`, kunci: `k${i}` },
        { locale: 'en' as const, slug: `b${i}`, kunci: `k${i}` },
      ]).flat(),
    );
    expect(sitemapLinks('https://samatva.id/blog/halaman/2/', site, many)?.map((l) => l.url)).toContain(
      'https://samatva.id/en/blog/page/2/',
    );
  });
  it('reads blog frontmatter and skips drafts', () => {
    const meta = readBlogMeta(['src/content/blog']);
    expect(meta).toContainEqual(expect.objectContaining({ locale: 'id', slug: 'apa-itu-negosiasi-hutang', kunci: 'apa-itu-negosiasi-hutang', terbit: '2026-12-01' }));
    expect(meta).toContainEqual(expect.objectContaining({ locale: 'en', slug: 'what-is-debt-negotiation', kunci: 'apa-itu-negosiasi-hutang', terbit: '2026-12-01' }));
  });
});

import { lastmodFor } from '../../src/lib/sitemap-alternates';

describe('lastmodFor', () => {
  const blog = [
    { locale: 'id' as const, slug: 'a', terbit: '2026-01-01', diperbarui: '2026-03-01' },
    { locale: 'id' as const, slug: 'b', terbit: '2026-02-01' },
    { locale: 'en' as const, slug: 'c', terbit: '2026-05-01' },
  ];
  const ctx = { blog, serviceDate: (_p: string) => '2026-06-01T00:00:00+00:00' as string | undefined };
  it('uses diperbarui ?? terbit for posts', () => {
    expect(lastmodFor('/blog/a/', ctx)).toBe(new Date('2026-03-01').toISOString());
    expect(lastmodFor('/blog/b/', ctx)).toBe(new Date('2026-02-01').toISOString());
  });
  it('blog index = newest post of that locale', () => {
    expect(lastmodFor('/blog/', ctx)).toBe(new Date('2026-03-01').toISOString());
    expect(lastmodFor('/en/blog/', ctx)).toBe(new Date('2026-05-01').toISOString());
  });
  it('services use file date, others omitted', () => {
    expect(lastmodFor('/layanan/negosiasi-hutang-perorangan/', ctx)).toBe('2026-06-01T00:00:00+00:00');
    expect(lastmodFor('/en/services/personal-debt-negotiation/', ctx)).toBe('2026-06-01T00:00:00+00:00');
    expect(lastmodFor('/tentang-kami/', ctx)).toBeUndefined();
    expect(lastmodFor('/blog/unknown/', ctx)).toBeUndefined();
  });
});
