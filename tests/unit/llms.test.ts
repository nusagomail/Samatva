import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildLlmsFull, type LlmsService } from '../../src/lib/llms';
import { layananKeys, slugId } from '../../src/lib/content-pure';

const site = new URL('https://samatva.id');
const mk = (locale: 'id' | 'en'): LlmsService[] =>
  layananKeys.map((k) => ({
    nama: `Nama ${k}`,
    ringkasan: `Ringkasan ${k}`,
    path: locale === 'id' ? `/layanan/${slugId[k]}/` : `/en/services/${k}/`,
    situasi: ['S1', 'S2'],
    jenisHutang: ['Kartu kredit'],
    cakupan: [{ judul: 'Telaah', teks: 'Memetakan kewajiban.' }],
    proses: [{ judul: 'Konsultasi', teks: 'Lewat WhatsApp.' }, { judul: 'Proposal', teks: 'Disusun.' }],
    faq: [{ tanya: 'Q?', jawab: 'J.' }],
    body: `Isi badan ${k}.`,
  }));

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt(site, { id: mk('id'), en: mk('en') });
  it('has heading and sections', () => {
    expect(txt.startsWith('# Samatva')).toBe(true);
    expect(txt).toContain('## Layanan');
    expect(txt).toContain('## Services');
  });
  it('links every ID and EN service with absolute urls and no prices', () => {
    expect(txt.match(/\]\(https:\/\/samatva\.id\/layanan\//g)).toHaveLength(layananKeys.length);
    expect(txt.match(/\]\(https:\/\/samatva\.id\/en\/services\//g)).toHaveLength(layananKeys.length);
    expect(txt).not.toContain('Rp ');
  });
  it('contains contact info', () => {
    for (const s of ['+62 851-8680-0193', 'wa.me/6285186800193', 'seluruh Indonesia', 'Gunung Sindur']) expect(txt).toContain(s);
  });
});

describe('buildLlmsFull', () => {
  it('renders each service with scope, steps and faq', () => {
    const out = buildLlmsFull(site, 'id', mk('id'));
    expect(out).toContain('# Samatva');
    expect(out.match(/^## /gm)).toHaveLength(layananKeys.length);
    expect(out).toContain('- S1');
    expect(out).toContain('- Kartu kredit');
    expect(out).toContain('- Telaah: Memetakan kewajiban.');
    expect(out).toContain('2. Proposal: Disusun.');
    expect(out).toContain('Q?');
    expect(out).toContain('Isi badan personal-debt-negotiation.');
    expect(out).toContain('https://samatva.id/layanan/negosiasi-hutang-perorangan/');
    expect(out).not.toContain('Rp ');
  });
});
