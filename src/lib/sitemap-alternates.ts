// Sitemap hreflang alternates. @astrojs/sitemap's i18n option only pairs identical paths, but our
// ID/EN slugs differ, so we build the pairs from the route map, service slugId and blog `kunci`.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { locales, type Locale } from '../i18n/ui';
import { blogIndexPath, blogPath, pagePath, servicePath, type Alternates, type PageKey } from '../i18n/routes';
import { POSTS_PER_PAGE, layananKeys, slugId } from './content-pure';

export interface BlogMeta {
  locale: Locale;
  slug: string;
  kunci?: string;
  /** Raw frontmatter dates (YYYY-MM-DD). */
  terbit?: string;
  diperbarui?: string;
}

export interface SitemapLink {
  lang: string;
  url: string;
}

const pageKeys: PageKey[] = ['home', 'services', 'fees', 'about', 'contact', 'blog', 'privacy'];

/** Every set of pages that are translations of each other (only sets with 2+ locales). */
export function alternateGroups(posts: BlogMeta[]): Alternates[] {
  const groups: Alternates[] = [
    ...pageKeys.map((k) => ({ id: pagePath(k, 'id'), en: pagePath(k, 'en') })),
    ...layananKeys.map((k) => ({ id: servicePath(slugId[k], 'id'), en: servicePath(k, 'en') })),
  ];

  const byKunci = new Map<string, Alternates>();
  for (const p of posts) {
    if (!p.kunci) continue;
    const g = byKunci.get(p.kunci) ?? {};
    g[p.locale] = blogPath(p.slug, p.locale);
    byKunci.set(p.kunci, g);
  }
  groups.push(...byKunci.values());

  const pages = (l: Locale) => Math.max(1, Math.ceil(posts.filter((p) => p.locale === l).length / POSTS_PER_PAGE));
  const shared = Math.min(...locales.map(pages));
  for (let n = 2; n <= shared; n++) {
    groups.push(Object.fromEntries(locales.map((l) => [l, blogIndexPath(l, n)])) as Alternates);
  }
  return groups.filter((g) => Object.keys(g).length > 1);
}

/** xhtml:link entries (id, en, x-default→id) for a sitemap URL, or undefined if it has no counterpart. */
export function sitemapLinks(url: string, site: URL, groups: Alternates[]): SitemapLink[] | undefined {
  const path = new URL(url).pathname;
  const g = groups.find((x) => Object.values(x).includes(path));
  if (!g) return undefined;
  const links: SitemapLink[] = locales.filter((l) => g[l]).map((l) => ({ lang: l, url: new URL(g[l]!, site).href }));
  if (g.id) links.push({ lang: 'x-default', url: new URL(g.id, site).href });
  return links;
}

function walkMdx(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return walkMdx(p);
    return /\.mdx?$/.test(n) ? [p] : [];
  });
}

/** Reads locale/slug/kunci of non-draft posts from `<root>/<locale>/<slug>.mdx` files. */
export function readBlogMeta(roots: string[]): BlogMeta[] {
  const out: BlogMeta[] = [];
  for (const root of roots) {
    for (const file of walkMdx(root)) {
      const rel = file.slice(root.length + 1).split('\\').join('/');
      const [locale, ...rest] = rel.replace(/\.mdx?$/, '').split('/');
      if (!locales.includes(locale as Locale)) continue;
      const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
      if (/^draft:\s*true\s*$/m.test(fm)) continue;
      const kunci = /^kunci:\s*["']?([^"'\r\n]+?)["']?\s*$/m.exec(fm)?.[1];
      const date = (k: string) => new RegExp(`^${k}:\\s*["']?([^"'\\r\\n]+?)["']?\\s*$`, 'm').exec(fm)?.[1];
      const terbit = date('terbit');
      const diperbarui = date('diperbarui');
      out.push({
        locale: locale as Locale,
        slug: rest.join('/'),
        ...(kunci ? { kunci } : {}),
        ...(terbit ? { terbit } : {}),
        ...(diperbarui ? { diperbarui } : {}),
      });
    }
  }
  return out;
}

export interface LastmodContext {
  blog: BlogMeta[];
  /** ISO date of the service page's last change, or undefined when unknown. */
  serviceDate: (path: string) => string | undefined;
}

const iso = (d: string): string | undefined => {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? undefined : t.toISOString();
};

/** Content file behind a service URL path (`/layanan/<slug>/` or `/en/services/<key>/`), if it is one. */
export function serviceFileFor(path: string): string | undefined {
  for (const l of locales) {
    const base = pagePath('services', l);
    if (!path.startsWith(base) || path === base) continue;
    const slug = path.slice(base.length).replace(/\/$/, '');
    if (slug.includes('/')) continue;
    return `src/content/layanan/${l}/${slug}.md`;
  }
  return undefined;
}

/** Last git commit date (ISO) of a file; undefined when git or history is unavailable. */
export function gitLastCommit(file: string): string | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

/** <lastmod> for a sitemap URL path: blog posts, blog index and service pages only. */
export function lastmodFor(path: string, ctx: LastmodContext): string | undefined {
  const postDate = (p: BlogMeta) => iso(p.diperbarui ?? p.terbit ?? '');
  for (const l of locales) {
    const mine = ctx.blog.filter((p) => p.locale === l);
    if (path === blogIndexPath(l)) {
      const dates = mine.map(postDate).filter((d): d is string => !!d).sort();
      return dates[dates.length - 1];
    }
    const post = mine.find((p) => blogPath(p.slug, l) === path);
    if (post) return postDate(post);
  }
  return serviceFileFor(path) ? ctx.serviceDate(path) : undefined;
}
