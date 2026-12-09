import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

const abs = (site: URL, p: string): string => new URL(p, site).href;
const orgId = (site: URL): string => abs(site, '/#organization');

// Structured-data crawlers do not reliably render SVG, so fall back to the default raster social image.
const imageUrl = (site: URL, p: string): string =>
  /\.svg(\?|#|$)/i.test(p) ? abs(site, '/og-default.png') : abs(site, p);

const orgDesc: Record<Locale, string> = {
  id: `${bisnis.nama} adalah konsultan jasa negosiasi hutang untuk perorangan dan perusahaan: menelaah kewajiban, menyusun proposal, dan mendampingi perundingan dengan kreditur.`,
  en: `${bisnis.nama} is a debt negotiation consultancy for individuals and companies: reviewing obligations, preparing proposals and supporting negotiations with creditors.`,
};

export function orgJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId(site),
    name: bisnis.nama,
    url: abs(site, '/'),
    logo: abs(site, '/icon-512.png'),
    telephone: '+' + bisnis.waNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${bisnis.alamat.jalan}, Kec. ${bisnis.alamat.kecamatan}`,
      addressLocality: bisnis.alamat.kota,
      addressRegion: bisnis.alamat.provinsi,
      postalCode: bisnis.alamat.kodePos,
      addressCountry: bisnis.alamat.negara,
    },
    openingHours: bisnis.jam.schema,
    areaServed: { '@type': 'Country', name: bisnis.areaServed },
    description: orgDesc[locale],
    ...(bisnis.sameAs.length > 0 ? { sameAs: [...bisnis.sameAs] } : {}),
  };
}

export function websiteJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: bisnis.nama,
    url: abs(site, locale === 'id' ? '/' : '/en/'),
    inLanguage: locale,
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbJsonLd(site: URL, items: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.path),
    })),
  };
}

export function faqJsonLd(items: { tanya: string; jawab: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.tanya,
      acceptedAnswer: { '@type': 'Answer', text: it.jawab },
    })),
  };
}

export function serviceJsonLd(
  site: URL,
  p: { nama: string; ringkasan: string; path: string; locale: Locale; audience: string },
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: p.nama,
    serviceType: p.locale === 'id' ? 'Negosiasi hutang' : 'Debt negotiation',
    description: p.ringkasan,
    url: abs(site, p.path),
    inLanguage: p.locale,
    provider: { '@id': orgId(site) },
    areaServed: { '@type': 'Country', name: bisnis.areaServed },
    audience: { '@type': 'Audience', audienceType: p.audience },
  };
}

export function blogPostingJsonLd(
  site: URL,
  p: {
    judul: string; deskripsi: string; path: string; terbit: Date;
    diperbarui?: Date; gambar: string; locale: Locale;
  },
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.judul,
    description: p.deskripsi,
    url: abs(site, p.path),
    mainEntityOfPage: abs(site, p.path),
    image: imageUrl(site, p.gambar),
    datePublished: p.terbit.toISOString(),
    dateModified: (p.diperbarui ?? p.terbit).toISOString(),
    inLanguage: p.locale,
    author: { '@type': 'Organization', name: `Tim ${bisnis.nama}` },
    publisher: { '@id': orgId(site) },
  };
}
