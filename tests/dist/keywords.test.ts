import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { HTMLElement } from 'node-html-parser';
import { loadHtml } from './helpers';
import { kataKunciArtikel, kataKunciHalaman, kataKunciLayanan } from '../../src/data/kata-kunci';
import { layananKeys, slugId } from '../../src/lib/content-pure';
import { blogPath, pagePath, servicePath } from '../../src/i18n/routes';
import { locales, type Locale } from '../../src/i18n/ui';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const file = (path: string) => `${path.replace(/^\//, '')}index.html`;

interface Case {
  path: string;
  keyword: string;
}

const cases: Case[] = [];
for (const loc of locales) {
  for (const [key, kw] of Object.entries(kataKunciHalaman)) {
    cases.push({ path: pagePath(key as keyof typeof kataKunciHalaman, loc), keyword: kw[loc].utama });
  }
  for (const k of layananKeys) {
    cases.push({ path: servicePath(loc === 'id' ? slugId[k] : k, loc), keyword: kataKunciLayanan[k][loc].utama });
  }
}

// Articles: map each published post (by its translation key) to its keyword.
for (const loc of locales) {
  const dir = join(process.cwd(), 'src/content/blog', loc);
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
    const src = readFileSync(join(dir, name), 'utf8');
    if (/^draft:\s*true/m.test(src)) continue;
    const kunci = src.match(/^kunci:\s*(.+)$/m)?.[1].trim();
    const kw = kunci ? kataKunciArtikel[kunci] : undefined;
    if (!kw) throw new Error(`Article ${loc}/${name} has no entry in kataKunciArtikel`);
    cases.push({ path: blogPath(name.replace(/\.mdx$/, ''), loc as Locale), keyword: kw[loc as Locale].utama });
  }
}

/** First substantial paragraph after the page's <h1>, in document order. */
function leadParagraph(main: HTMLElement): string {
  const all = main.querySelectorAll('*');
  const h1 = all.findIndex((el) => el.tagName === 'H1');
  const p = all.slice(h1 + 1).find((el) => el.tagName === 'P' && el.text.trim().length > 40);
  return p?.text ?? '';
}

describe('target keyword per page', () => {
  it('covers every service and article', () => {
    expect(cases.length).toBe(2 * (Object.keys(kataKunciHalaman).length + layananKeys.length) + 6);
  });

  for (const c of cases) {
    describe(`${c.path} → "${c.keyword}"`, () => {
      const root = loadHtml(file(c.path));
      const kw = norm(c.keyword);
      it('is in <title>', () => expect(norm(root.querySelector('title')!.text)).toContain(kw));
      it('is in <h1>', () => expect(norm(root.querySelector('h1')!.text)).toContain(kw));
      it('is in meta description', () =>
        expect(norm(root.querySelector('meta[name="description"]')!.getAttribute('content')!)).toContain(kw));
      it('is in the opening paragraph', () => expect(norm(leadParagraph(root.querySelector('main')!))).toContain(kw));
    });
  }
});
