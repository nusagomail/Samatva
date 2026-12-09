import { describe, it, expect } from 'vitest';
import {
  orgJsonLd, websiteJsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, blogPostingJsonLd,
} from '../../src/lib/jsonld';

const site = new URL('https://x.com');
const rt = (x: unknown) => JSON.parse(JSON.stringify(x));

describe('jsonld', () => {
  it('org', () => {
    const o: any = orgJsonLd(site, 'id');
    expect(o['@type']).toEqual(['Organization', 'ProfessionalService']);
    expect(o['@id']).toBe('https://x.com/#organization');
    expect(o.telephone).toBe('+6285714027045');
    expect(o.openingHours).toBe('Mo-Sa 08:00-17:00');
    expect(o.logo).toBe('https://x.com/icon-512.png');
    expect(o.address.addressLocality).toBe('Depok');
    expect(o.address.postalCode).toBe('16511');
    expect(o).not.toHaveProperty('geo');
    expect(o).not.toHaveProperty('sameAs');
    expect(rt(o)).toEqual(o);
    expect((orgJsonLd(site, 'en') as any).description).toContain('debt negotiation consultancy for individuals and companies');
  });
  it('website', () => {
    const w: any = websiteJsonLd(site, 'en');
    expect(w.inLanguage).toBe('en');
    expect(w.url).toBe('https://x.com/en/');
    expect(rt(w)).toEqual(w);
  });
  it('breadcrumb', () => {
    const b: any = breadcrumbJsonLd(site, [{ name: 'A', path: '/' }, { name: 'B', path: '/layanan/' }]);
    expect(b.itemListElement.map((i: any) => i.position)).toEqual([1, 2]);
    expect(b.itemListElement[1].item).toBe('https://x.com/layanan/');
    expect(rt(b)).toEqual(b);
  });
  it('faq', () => {
    const f: any = faqJsonLd([{ tanya: 'q', jawab: 'a' }]);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('a');
    expect(rt(f)).toEqual(f);
  });
  it('service', () => {
    const p: any = serviceJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/layanan/n/', locale: 'id', audience: 'Individu' });
    expect(p['@type']).toBe('Service');
    expect(p.serviceType).toBe('Negosiasi hutang');
    expect(p.provider['@id']).toBe('https://x.com/#organization');
    expect(p.url).toBe('https://x.com/layanan/n/');
    expect(p.audience).toEqual({ '@type': 'Audience', audienceType: 'Individu' });
    expect(p.areaServed.name).toBe('Indonesia');
    expect(p).not.toHaveProperty('offers');
    expect(rt(p)).toEqual(p);
  });
  it('blog images fall back to og-default.png for SVG', () => {
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: new Date(), gambar: '/_astro/c.def.svg', locale: 'id' });
    expect(b.image).toBe('https://x.com/og-default.png');
  });
  it('org description names the service', () => {
    expect((orgJsonLd(site, 'id') as any).description).toContain('negosiasi hutang untuk perorangan dan perusahaan');
  });
  it('blog', () => {
    const d = new Date('2026-01-02T00:00:00Z');
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: d, gambar: '/i.png', locale: 'id' });
    expect(b.author.name).toBe('Tim Samatva');
    expect(b.datePublished).toBe(d.toISOString());
    expect(b.dateModified).toBe(d.toISOString());
    expect(b.inLanguage).toBe('id');
    expect(b.publisher['@id']).toBe('https://x.com/#organization');
    expect(rt(b)).toEqual(b);
  });
});
