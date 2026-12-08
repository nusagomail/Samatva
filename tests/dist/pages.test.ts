import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { listHtml, loadHtml, readDist } from './helpers';

const SITE = 'https://samatva.id';
const WA = 'a[href*="wa.me/6285186800193"]';

const slugs: Record<string, string> = {
  'personal-debt-negotiation': 'negosiasi-hutang-individu',
  'corporate-debt-negotiation': 'negosiasi-hutang-korporasi',
};

const serviceFiles = [
  ...Object.values(slugs).map((s) => `layanan/${s}/index.html`),
  ...Object.keys(slugs).map((k) => `en/services/${k}/index.html`),
];

const expected = [
  'index.html',
  'tentang-kami/index.html',
  'kontak/index.html',
  'kebijakan-privasi/index.html',
  'layanan/index.html',
  'en/index.html',
  'en/about/index.html',
  'en/contact/index.html',
  'en/privacy-policy/index.html',
  'en/services/index.html',
  ...serviceFiles,
  '404.html',
];

/** URL path a dist file is served at. */
const urlPath = (rel: string): string => '/' + rel.replace(/index\.html$/, '');
/** dist file for an absolute site URL. */
const fileFor = (href: string): string => {
  const p = new URL(href).pathname.replace(/^\//, '');
  return p.endsWith('/') || p === '' ? `${p}index.html` : p;
};

const html = () => listHtml();

/** Blog post pages whose source has no translation sharing its `kunci` (blog tests cover them). */
function singleLanguagePost(rel: string): boolean {
  const m = /^(en\/)?blog\/([^/]+)\/index\.html$/.exec(rel);
  if (!m || ['page', 'halaman'].includes(m[2])) return false;
  const root = join(process.cwd(), 'src/content/blog');
  const fm = (loc: string, f: string) => readFileSync(join(root, loc, f), 'utf8').split('---')[1];
  const kunci = (loc: string, f: string) => /^kunci:\s*(\S+)/m.exec(fm(loc, f))?.[1];
  const own = m[1] ? 'en' : 'id';
  const other = m[1] ? 'id' : 'en';
  const k = kunci(own, `${m[2]}.mdx`);
  if (!k) return true;
  return !readdirSync(join(root, other)).some((f) => kunci(other, f) === k);
}

describe('pages', () => {
  it('builds all 15 core pages', () => {
    expect(expected).toHaveLength(15);
    const all = html();
    for (const f of expected) expect(all, f).toContain(f);
  });

  it('every page has one h1, a unique title, a sized meta description, canonical and lang', () => {
    const titles = new Map<string, string>();
    for (const f of html()) {
      const doc = loadHtml(f);
      expect(doc.querySelectorAll('h1'), `${f} h1`).toHaveLength(1);

      const title = doc.querySelector('title')?.text.trim() ?? '';
      expect(title, `${f} title`).not.toBe('');
      expect(titles.get(title), `${f} duplicate title of ${titles.get(title)}`).toBeUndefined();
      titles.set(title, f);

      const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
      expect(desc.length, `${f} description "${desc}"`).toBeGreaterThanOrEqual(50);
      expect(desc.length, `${f} description "${desc}"`).toBeLessThanOrEqual(160);

      const lang = doc.querySelector('html')?.getAttribute('lang');
      expect(lang, `${f} lang`).toBe(f.startsWith('en/') ? 'en' : 'id');

      const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
      if (f === '404.html') {
        expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
        expect(canonical, '404 must not declare a canonical').toBeUndefined();
      } else {
        expect(canonical, `${f} canonical`).toBe(SITE + urlPath(f));
      }
    }
  });

  it('hreflang links are reciprocal and x-default points to the ID version', () => {
    for (const f of html()) {
      const doc = loadHtml(f);
      const en = doc.querySelector('link[hreflang="en"]')?.getAttribute('href');
      const id = doc.querySelector('link[hreflang="id"]')?.getAttribute('href');
      if (f === '404.html') continue;
      if (singleLanguagePost(f)) {
        expect(en && id, `${f} single-language post must not declare both languages`).toBeFalsy();
        continue;
      }
      expect(en, `${f} hreflang en`).toBeTruthy();
      expect(id, `${f} hreflang id`).toBeTruthy();
      const xd = doc.querySelector('link[hreflang="x-default"]')?.getAttribute('href');
      expect(xd, `${f} x-default`).toBe(id);

      const self = SITE + urlPath(f);
      const other = f.startsWith('en/') ? id! : en!;
      expect([en, id], `${f} lists itself`).toContain(self);
      const target = fileFor(other);
      expect(existsSync(join(process.cwd(), 'dist', target)), `${f} → ${target} exists`).toBe(true);
      const back = loadHtml(target)
        .querySelector(`link[hreflang="${f.startsWith('en/') ? 'en' : 'id'}"]`)
        ?.getAttribute('href');
      expect(back, `${target} points back to ${f}`).toBe(self);
    }
  });

  it('service pages have a WhatsApp link naming the service', () => {
    for (const f of serviceFiles) {
      const doc = loadHtml(f);
      // The service's name is the last breadcrumb; the h1 is a longer heading.
      const name = doc.querySelector('nav [aria-current="page"]')!.text.trim();
      expect(name.length, f).toBeGreaterThan(3);
      const links = doc.querySelectorAll(WA);
      const naming = links.filter(
        (a) => a.text.includes(name) && decodeURIComponent(a.getAttribute('href') ?? '').includes(name),
      );
      expect(naming.length, `${f} WA link mentioning "${name}"`).toBeGreaterThan(0);
    }
  });

  it('service without youtube renders no video section', () => {
    const base = join(process.cwd(), 'src/content/layanan');
    for (const loc of ['id', 'en']) {
      for (const file of readdirSync(join(base, loc))) {
        const src = readFileSync(join(base, loc, file), 'utf8');
        const fm = src.split('---')[1];
        const slug = /^slug:\s*(\S+)/m.exec(fm)![1];
        const page = loc === 'id' ? `layanan/${slug}/index.html` : `en/services/${slug}/index.html`;
        const hasYt = /^youtube:/m.test(fm);
        const yt = loadHtml(page).querySelectorAll('.yt');
        if (hasYt) expect(yt.length, page).toBeGreaterThan(0);
        else expect(yt, page).toHaveLength(0);
      }
    }
  });

  it('dist contains no TODO-KONFIRMASI and no map embeds', () => {
    const dist = join(process.cwd(), 'dist');
    const walk = (d: string): string[] =>
      readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
    for (const file of walk(dist).filter((p) => /\.(html|xml|txt|js|css|json|webmanifest)$/.test(p))) {
      const text = readFileSync(file, 'utf8');
      for (const bad of ['TODO-KONFIRMASI', 'maps.google', 'google.com/maps']) {
        expect(text.includes(bad), `${file} contains ${bad}`).toBe(false);
      }
    }
  });

  it('all JSON-LD blocks parse and carry @context', () => {
    for (const f of html()) {
      const blocks = loadHtml(f).querySelectorAll('script[type="application/ld+json"]');
      expect(blocks.length, f).toBeGreaterThan(0);
      for (const b of blocks) {
        const data = JSON.parse(b.text);
        expect(data['@context'], f).toBe('https://schema.org');
      }
    }
  });

  it('no page shows prices or fee figures, and no structured data carries offers', () => {
    const price = /Rp \d{1,3}(?:\.\d{3})+/;
    for (const f of listHtml()) {
      const doc = loadHtml(f);
      expect(doc.querySelector('main')?.text ?? '', f).not.toMatch(price);
      expect(doc.querySelector('title')?.text ?? '', f).not.toMatch(price);
      for (const b of doc.querySelectorAll('script[type="application/ld+json"]')) {
        expect(b.text, f).not.toMatch(/"offers"|"price"/);
      }
    }
  });

  it('the consultation form builds a WhatsApp message on home, contact and service pages', () => {
    const withForm = ['index.html', 'en/index.html', 'kontak/index.html', 'en/contact/index.html', ...serviceFiles];
    for (const f of withForm) {
      const doc = loadHtml(f);
      const form = doc.querySelector('[data-konsul]');
      expect(form, f).toBeTruthy();
      for (const key of ['nama', 'kota', 'total', 'kreditur', 'cerita']) {
        expect(form!.querySelector(`[data-f="${key}"]`), `${f}: ${key}`).toBeTruthy();
      }
      expect(form!.querySelectorAll('input[data-jenis]').length, f).toBeGreaterThan(3);
      expect(form!.querySelectorAll('input[data-kondisi]').length, f).toBe(4);
      const link = form!.querySelector('a[data-konsul-link]');
      expect(link, f).toBeTruthy();
      const text = new URL(link!.getAttribute('href')!).searchParams.get('text') ?? '';
      expect(text, f).toMatch(
        f.startsWith('en/') ? /^Hello Samatva, I would like a debt negotiation consultation\./ : /^Halo Samatva, saya ingin konsultasi negosiasi hutang\./,
      );
    }
    // On a service page the client type is preset and the message names the service.
    const corp = loadHtml('layanan/negosiasi-hutang-korporasi/index.html').querySelector('[data-konsul]')!;
    const text = new URL(corp.querySelector('a[data-konsul-link]')!.getAttribute('href')!).searchParams.get('text')!;
    expect(text).toContain('*Layanan: Negosiasi Hutang Korporasi*');
    expect(text).toContain('Jenis klien: Korporasi');
    expect(corp.querySelector('[data-f="perusahaan"]')).toBeTruthy();
    const indiv = loadHtml('layanan/negosiasi-hutang-individu/index.html').querySelector('[data-konsul]')!;
    expect(indiv.querySelector('[data-f="perusahaan"]')).toBeFalsy();
  });

  it('home and service pages carry FAQ and service structured data', () => {
    const types = (f: string) =>
      loadHtml(f)
        .querySelectorAll('script[type="application/ld+json"]')
        .map((b) => JSON.parse(b.text)['@type']);
    expect(types('index.html')).toContain('FAQPage');
    expect(types('en/index.html')).toContain('FAQPage');
    for (const f of serviceFiles) {
      const ts = types(f);
      expect(ts, f).toContain('Service');
      expect(ts, f).toContain('BreadcrumbList');
      expect(ts, f).toContain('FAQPage');
    }
  });

  it('contact pages show phone, address and hours without a map', () => {
    for (const f of ['kontak/index.html', 'en/contact/index.html']) {
      const doc = loadHtml(f);
      const raw = readDist(f);
      expect(doc.querySelector('main a[href="tel:+6285186800193"]'), f).toBeTruthy();
      expect(doc.querySelector(`main ${WA}`), f).toBeTruthy();
      expect(doc.querySelector('main')!.text).toContain('Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat');
      expect(raw).not.toContain('<iframe');
    }
    expect(loadHtml('kontak/index.html').querySelector('main')!.text).toContain('Senin–Sabtu 08.00–17.00 WIB');
    expect(loadHtml('en/contact/index.html').querySelector('main')!.text).toContain('Monday–Saturday 08:00–17:00 WIB');
  });
});
