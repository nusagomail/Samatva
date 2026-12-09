import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { jenisKlienList, layananKeys } from './lib/content-pure';

// Keep entry ids as `<locale>/<file>` (e.g. `id/negosiasi-hutang-perorangan`). The glob loader's default
// generateId would use the frontmatter `slug` field as the id, so we override it.
const generateId = ({ entry }: { entry: string }) =>
  entry.replace(/^(src\/content\/blog|tests\/fixtures\/blog)\//, '').replace(/\.(md|mdx)$/, '');

const layanan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/layanan', generateId }),
  schema: z.object({
    kunci: z.enum(layananKeys),
    slug: z.string(),
    /** Service name in cards, breadcrumbs and WhatsApp messages. */
    nama: z.string(),
    /** Who the service is for; tailors the WhatsApp consultation checklist. */
    klien: z.enum(jenisKlienList),
    /** Page heading (h1). */
    judul: z.string(),
    /** Optional <title> text without “ | Samatva”; falls back to a title built from nama. */
    judulSeo: z.string().max(70).optional(),
    /** Small line above the h1. */
    kicker: z.string(),
    /** Opening paragraphs under the h1. */
    pembuka: z.array(z.string()).min(1),
    urutan: z.number().int(),
    ringkasan: z.string().max(320),
    deskripsiMeta: z.string().min(50).max(160),
    /** Situations the service is for. */
    situasi: z.array(z.string()).min(3),
    /** Debt types handled. */
    jenisHutang: z.array(z.string()).min(3),
    /** What Samatva does. */
    cakupan: z.array(z.object({ judul: z.string(), teks: z.string() })).min(3),
    /** How the engagement runs, step by step. */
    proses: z.array(z.object({ judul: z.string(), teks: z.string() })).min(3).max(6),
    /** Documents to prepare. */
    dokumen: z.array(z.string()).min(3),
    faq: z.array(z.object({ tanya: z.string(), jawab: z.string() })).min(3).max(12),
    youtube: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
    terkait: z.array(z.enum(layananKeys)).max(3).default([]),
  }),
});

const blog = defineCollection({
  // Test fixtures (e.g. a single-language post) are only loaded when INCLUDE_FIXTURES=1.
  loader: glob({
    pattern:
      process.env.INCLUDE_FIXTURES === '1'
        ? ['src/content/blog/**/*.mdx', 'tests/fixtures/blog/**/*.mdx']
        : ['src/content/blog/**/*.mdx'],
    base: '.',
    generateId,
  }),
  schema: ({ image }) =>
    z.object({
      kunci: z.string().optional(),
      judul: z.string(),
      /** Optional <title> text without “ | Samatva”; falls back to judul. */
      judulSeo: z.string().max(70).optional(),
      /** Optional FAQ shown under the article, with FAQPage JSON-LD. */
      faq: z.array(z.object({ tanya: z.string(), jawab: z.string() })).max(12).optional(),
      deskripsi: z.string().min(50).max(160),
      terbit: z.coerce.date(),
      diperbarui: z.coerce.date().optional(),
      sampul: image(),
      sampulAlt: z.string(),
      tag: z.array(z.string()).default([]),
      layananTerkait: z.array(z.enum(layananKeys)).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { layanan, blog };
