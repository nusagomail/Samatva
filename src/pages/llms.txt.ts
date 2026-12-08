import { buildLlmsTxt } from '../lib/llms';
import { loadLlmsServices } from '../lib/llms-data';
import { getSiteUrl } from '../lib/site';

export const GET = async () =>
  new Response(
    buildLlmsTxt(getSiteUrl(), { id: await loadLlmsServices('id'), en: await loadLlmsServices('en') }),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
