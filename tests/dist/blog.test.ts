import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listHtml, loadHtml, readDist } from './helpers';

const SITE = 'https://samatva.id';
const SRC = join(process.cwd(), 'src/content/blog');

interface Post { locale: 'id' | 'en'; slug: string; kunci?: string; draft: boolean }

function sourcePosts(): Post[] {
  return (['id', 'en'] as const).flatMap((locale) => {
    const dir = join(SRC, locale);
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => {
        const fm = readFileSync(join(dir, f), 'utf8').split('---')[1];
        return {
          locale,
          slug: f.replace(/\.mdx$/, ''),
          kunci: /^kunci:\s*(\S+)/m.exec(fm)?.[1],
          draft: /^draft:\s*true/m.test(fm),
        };
      });
  });
}

const postFile = (p: Post) => (p.locale === 'id' ? `blog/${p.slug}/index.html` : `en/blog/${p.slug}/index.html`);
const published = () => sourcePosts().filter((p) => !p.draft);

describe('blog', () => {
  it('has blog index pages in both languages', () => {
    const all = listHtml();
    expect(all).toContain('blog/index.html');
    expect(all).toContain('en/blog/index.html');
  });

  it('has at least one published article per language', () => {
    expect(published().filter((p) => p.locale === 'id').length).toBeGreaterThan(0);
    expect(published().filter((p) => p.locale === 'en').length).toBeGreaterThan(0);
  });

  it('every article has BlogPosting and BreadcrumbList JSON-LD authored by Tim Samatva', () => {
    for (const p of published()) {
      const doc = loadHtml(postFile(p));
      const data = doc.querySelectorAll('script[type="application/ld+json"]').map((b) => JSON.parse(b.text));
      const post = data.find((d) => d['@type'] === 'BlogPosting');
      expect(post, postFile(p)).toBeTruthy();
      expect(post.author.name).toBe('Tim Samatva');
      expect(data.map((d) => d['@type'])).toContain('BreadcrumbList');
      expect(doc.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article');
      expect(doc.querySelector('time[datetime]'), postFile(p)).toBeTruthy();
    }
  });

  it('article with at least three headings shows a table of contents', () => {
    for (const p of published()) {
      const doc = loadHtml(postFile(p));
      expect(doc.querySelectorAll('article h2').length, p.slug).toBeGreaterThanOrEqual(3);
      expect(doc.querySelector('nav[aria-label="Daftar Isi"], nav[aria-label="Table of Contents"]'), p.slug).toBeTruthy();
    }
  });

  it('first index page lists articles and no /halaman/1/ page exists', () => {
    const all = listHtml();
    expect(all.some((f) => /blog\/(halaman|page)\/1\/index\.html$/.test(f))).toBe(false);
    for (const [file, loc] of [['blog/index.html', 'id'], ['en/blog/index.html', 'en']] as const) {
      const doc = loadHtml(file);
      expect(doc.querySelectorAll('main article').length, file).toBe(published().filter((p) => p.locale === loc).length);
    }
  });

  it('rss feeds are valid with absolute item links and exclude drafts', () => {
    for (const [file, loc] of [['rss.xml', 'id'], ['en/rss.xml', 'en']] as const) {
      const xml = readDist(file);
      expect(xml).toContain('<rss');
      const items = [...xml.matchAll(/<item>[\s\S]*?<\/item>/g)].map((m) => m[0]);
      expect(items.length, file).toBe(published().filter((p) => p.locale === loc).length);
      for (const it of items) {
        const link = /<link>([^<]+)<\/link>/.exec(it)?.[1];
        expect(link, file).toMatch(new RegExp(`^${SITE}/`));
      }
      for (const d of sourcePosts().filter((p) => p.draft && p.locale === loc)) {
        expect(xml).not.toContain(`/${d.slug}/`);
      }
    }
  });

  it('pages advertise their own language rss feed', () => {
    expect(loadHtml('index.html').querySelector('link[type="application/rss+xml"]')?.getAttribute('href')).toBe('/rss.xml');
    expect(loadHtml('en/index.html').querySelector('link[type="application/rss+xml"]')?.getAttribute('href')).toBe('/en/rss.xml');
  });

  it('draft articles and test fixtures are not in dist', () => {
    const all = listHtml();
    for (const d of sourcePosts().filter((p) => p.draft)) expect(all).not.toContain(postFile(d));
    expect(all).not.toContain('blog/satu-bahasa/index.html');
  });

  it('single-language articles declare no hreflang to another language', () => {
    const posts = sourcePosts();
    for (const p of published()) {
      const doc = loadHtml(postFile(p));
      const paired = p.kunci && posts.some((o) => o.kunci === p.kunci && o.locale !== p.locale && !o.draft);
      const other = p.locale === 'id' ? 'en' : 'id';
      const alt = doc.querySelector(`link[hreflang="${other}"]`);
      if (paired) expect(alt, postFile(p)).toBeTruthy();
      else expect(alt, postFile(p)).toBeNull();
    }
  });
});
