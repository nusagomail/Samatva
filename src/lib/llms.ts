import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

export interface LlmsService {
  nama: string;
  ringkasan: string;
  /** Site-relative path with trailing slash. */
  path: string;
  situasi: string[];
  jenisHutang: string[];
  cakupan: { judul: string; teks: string }[];
  proses: { judul: string; teks: string }[];
  faq: { tanya: string; jawab: string }[];
  /** Markdown body text of the service page. */
  body?: string;
}

const abs = (site: URL, path: string) => new URL(path, site).href;

export function buildLlmsTxt(site: URL, data: Record<Locale, LlmsService[]>): string {
  const list = (items: LlmsService[]) => items.map((p) => `- [${p.nama}](${abs(site, p.path)}): ${p.ringkasan}`).join('\n');
  return `# ${bisnis.nama}

> ${bisnis.nama} adalah konsultan jasa negosiasi hutang untuk perorangan dan perusahaan. Kami menelaah kondisi keuangan dan seluruh kewajiban, menyusun proposal yang realistis, lalu mendampingi perundingan dengan bank, multifinance, dan kreditur lain. Konsultasi awal lewat WhatsApp. ${bisnis.nama} is a debt negotiation consultancy for individuals and companies. We review your finances and obligations, prepare a realistic proposal, and support your negotiations with banks, multifinance companies and other creditors. First consultation on WhatsApp.

## Layanan

${list(data.id)}

## Services

${list(data.en)}

## Kontak / Contact

- WhatsApp: [${bisnis.teleponTampil}](https://wa.me/${bisnis.waNumber})
- Jam kerja / Hours: ${bisnis.jam.id} / ${bisnis.jam.en}
- Alamat / Address: ${bisnis.alamatSatuBaris}
- Area layanan / Service area: seluruh Indonesia / all of Indonesia
- Biaya layanan / Fees: ${abs(site, '/biaya-layanan/')} , ${abs(site, '/en/fees/')}
- Website: ${abs(site, '/')}
- English: ${abs(site, '/en/')}
- Teks lengkap / Full text: ${abs(site, '/llms-full.txt')} , ${abs(site, '/en/llms-full.txt')}
`;
}

const labels: Record<Locale, { situasi: string; jenis: string; cakupan: string; proses: string; faq: string; intro: string }> = {
  id: {
    situasi: 'Cocok untuk',
    jenis: 'Jenis hutang',
    cakupan: 'Yang kami kerjakan',
    proses: 'Alur kerja',
    faq: 'Pertanyaan umum',
    intro: 'Konsultan jasa negosiasi hutang untuk perorangan dan perusahaan. Konsultasi awal lewat WhatsApp; keputusan akhir atas proposal tetap ada pada kreditur.',
  },
  en: {
    situasi: 'Suitable for',
    jenis: 'Types of debt',
    cakupan: 'What we do',
    proses: 'How it works',
    faq: 'FAQ',
    intro: 'A debt negotiation consultancy for individuals and companies. First consultation on WhatsApp; the final decision on any proposal rests with the creditor.',
  },
};

export function buildLlmsFull(site: URL, locale: Locale, layanan: LlmsService[]): string {
  const l = labels[locale];
  const sections = layanan.map((p) => {
    const faq = p.faq.map((f) => `**${f.tanya}**\n${f.jawab}`).join('\n\n');
    const body = p.body?.trim() ? `\n${p.body.trim()}\n` : '';
    return `## ${p.nama}

${abs(site, p.path)}

${p.ringkasan}
${body}
### ${l.situasi}

${p.situasi.map((a) => `- ${a}`).join('\n')}

### ${l.jenis}

${p.jenisHutang.map((a) => `- ${a}`).join('\n')}

### ${l.cakupan}

${p.cakupan.map((a) => `- ${a.judul}: ${a.teks}`).join('\n')}

### ${l.proses}

${p.proses.map((a, i) => `${i + 1}. ${a.judul}: ${a.teks}`).join('\n')}

### ${l.faq}

${faq}`;
  });
  return `# ${bisnis.nama}\n\n> ${l.intro}\n\nWhatsApp: ${bisnis.teleponTampil}\n\n${sections.join('\n\n')}\n`;
}
