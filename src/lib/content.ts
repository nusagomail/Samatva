import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';
import { locales } from '../i18n/ui';
import { blogPath, servicePath, type Alternates } from '../i18n/routes';
import { checkPairs, localeOf, POSTS_PER_PAGE, slugId, type LayananKey } from './content-pure';

export * from './content-pure';

export type LayananEntry = CollectionEntry<'layanan'>;
export type PostEntry = CollectionEntry<'blog'>;

export const postSlug = (post: PostEntry): string => post.id.split('/').slice(1).join('/');

export async function getLayanan(locale: Locale): Promise<LayananEntry[]> {
  const all = await getCollection('layanan', (e) => localeOf(e.id) === locale);
  return all.sort((a, b) => a.data.urutan - b.data.urutan);
}

export async function getLayananByKey(key: LayananKey, locale: Locale): Promise<LayananEntry | undefined> {
  return (await getLayanan(locale)).find((e) => e.data.kunci === key);
}

export async function getPosts(locale: Locale): Promise<PostEntry[]> {
  const all = await getCollection('blog', (e) => localeOf(e.id) === locale && (import.meta.env.DEV || !e.data.draft));
  return all.sort((a, b) => b.data.terbit.valueOf() - a.data.terbit.valueOf());
}

/** Number of blog index pages for a locale (at least 1). */
export async function blogPageCount(locale: Locale): Promise<number> {
  return Math.max(1, Math.ceil((await getPosts(locale)).length / POSTS_PER_PAGE));
}

export function layananAlternates(key: LayananKey): Alternates {
  return { id: servicePath(slugId[key], 'id'), en: servicePath(key, 'en') };
}

/** Alternate-language URLs for a post: only locales that have a post with the same `kunci`. */
export async function postAlternates(post: PostEntry): Promise<Alternates> {
  const alt: Alternates = { [localeOf(post.id)]: blogPath(postSlug(post), localeOf(post.id)) };
  const kunci = post.data.kunci;
  if (!kunci) return alt;
  for (const l of locales) {
    const match = (await getPosts(l)).find((p) => p.data.kunci === kunci);
    if (match) alt[l] = blogPath(postSlug(match), l);
  }
  return alt;
}

/** Call from getStaticPaths of service/blog pages so the build fails on broken pairing. */
export async function assertContentValid(): Promise<void> {
  const layanan = await getCollection('layanan');
  const blog = await getCollection('blog');
  const errors = [
    ...checkPairs(
      layanan.map((e) => ({ kunci: e.data.kunci, locale: localeOf(e.id), slug: e.data.slug })),
      true,
    ).map((m) => `[layanan] ${m}`),
    ...checkPairs(
      blog.map((e) => ({ kunci: e.data.kunci, locale: localeOf(e.id), slug: e.id.split('/').slice(1).join('/') })),
      false,
    ).map((m) => `[blog] ${m}`),
  ];
  if (errors.length) throw new Error(`Content validation failed:\n- ${errors.join('\n- ')}`);
}
