import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { getSiteUrl } from './src/lib/site.ts';
import { samatvaHeaders } from './integrations/headers.ts';
import { alternateGroups, gitLastCommit, lastmodFor, serviceFileFor, readBlogMeta, sitemapLinks } from './src/lib/sitemap-alternates.ts';

const site = getSiteUrl();
const blogRoots = ['src/content/blog', ...(process.env.INCLUDE_FIXTURES === '1' ? ['tests/fixtures/blog'] : [])];
const blogMeta = readBlogMeta(blogRoots);
const altGroups = alternateGroups(blogMeta);
const lastmodCtx = {
  blog: blogMeta,
  serviceDate: (path) => {
    const f = serviceFileFor(path);
    return f ? gitLastCommit(f) : undefined;
  },
};

export default defineConfig({
  output: 'static',
  site: site.href,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      // ID/EN slugs differ, so the built-in i18n option cannot pair them; attach hreflang links ourselves.
      serialize: (item) => {
        const links = sitemapLinks(item.url, site, altGroups);
        const lastmod = lastmodFor(new URL(item.url).pathname, lastmodCtx);
        return { ...item, ...(links ? { links } : {}), ...(lastmod ? { lastmod } : {}) };
      },
    }),
    samatvaHeaders(),
  ],
  vite: { plugins: [tailwindcss()] },
});
