import { describe, it, expect } from 'vitest';
import { buildRobots } from '../../src/lib/robots';

const site = new URL('https://samatva.id');
const bots = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];

describe('buildRobots', () => {
  it('disallows everything when not indexable', () => {
    const txt = buildRobots(new URL('https://x.workers.dev'), false);
    expect(txt.trim()).toBe('User-agent: *\nDisallow: /');
  });
  it('allows all and lists AI bots + sitemap when indexable', () => {
    const txt = buildRobots(site, true);
    expect(txt).toContain('User-agent: *\nAllow: /');
    for (const b of bots) expect(txt).toContain(`User-agent: ${b}\nAllow: /`);
    expect(txt).toContain('Sitemap: https://samatva.id/sitemap-index.xml');
    expect(txt).not.toContain('Disallow');
  });
});
