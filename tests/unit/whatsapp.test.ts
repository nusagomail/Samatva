import { describe, it, expect } from 'vitest';
import { waKonsultasiLink, waKonsultasiText, waLink } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo Samatva, saya ingin konsultasi tentang hutang saya.');
    expect(text(waLink('id', 'Negosiasi Hutang Individu'))).toBe(
      'Halo Samatva, saya ingin konsultasi tentang *Negosiasi Hutang Individu*.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello Samatva, I would like a consultation about my debts.');
    expect(text(waLink('en', 'Corporate Debt Negotiation'))).toBe(
      'Hello Samatva, I would like a consultation about *Corporate Debt Negotiation*.',
    );
  });
});

describe('waKonsultasiText', () => {
  const full = {
    layanan: 'Negosiasi Hutang Korporasi',
    klien: 'Korporasi / badan usaha',
    nama: 'Andi Pratama',
    perusahaan: 'CV Maju  Jaya',
    kota: 'Kabupaten Bogor',
    jenisHutang: ['Kredit modal kerja', 'Leasing / multifinance'],
    total: 'Rp 1–5 miliar',
    kreditur: '2–3',
    kondisi: 'Menunggak kurang dari 3 bulan',
    cerita: 'Omzet turun sejak awal tahun,\n cicilan modal kerja tertunda.',
  };

  it('writes a complete consultation request (id)', () => {
    expect(waKonsultasiText('id', full)).toBe(
      [
        'Halo Samatva, saya ingin konsultasi negosiasi hutang.',
        '',
        '*Layanan: Negosiasi Hutang Korporasi*',
        'Jenis klien: Korporasi / badan usaha',
        'Nama: Andi Pratama',
        'Perusahaan: CV Maju Jaya',
        'Domisili: Kabupaten Bogor',
        '',
        '*Kondisi hutang*',
        'Jenis hutang: Kredit modal kerja, Leasing / multifinance',
        'Perkiraan total hutang: Rp 1–5 miliar',
        'Jumlah kreditur: 2–3',
        'Kondisi pembayaran: Menunggak kurang dari 3 bulan',
        'Cerita singkat: Omzet turun sejak awal tahun, cicilan modal kerja tertunda.',
        '',
        'Mohon informasi jadwal konsultasi awal. Terima kasih.',
      ].join('\n'),
    );
  });

  it('leaves out empty optional lines and keeps required blanks', () => {
    const msg = waKonsultasiText('id', {});
    expect(msg).toContain('Jenis klien: \nNama: \nDomisili: ');
    expect(msg).toContain('Jenis hutang: \nKondisi pembayaran: ');
    expect(msg).not.toMatch(/Layanan|Perusahaan|Perkiraan|Jumlah kreditur|Cerita/);
  });

  it('english message', () => {
    const msg = waKonsultasiText('en', { klien: 'Individual', jenisHutang: ['Credit cards'], kondisi: 'Still paying' });
    expect(msg.startsWith('Hello Samatva, I would like a debt negotiation consultation.\n\nClient type: Individual')).toBe(true);
    expect(msg).toContain('*Debt situation*\nTypes of debt: Credit cards\nPayment situation: Still paying');
    expect(msg.endsWith('Please let me know when we can have a first consultation. Thank you.')).toBe(true);
  });

  it('builds an encoded wa.me link', () => {
    const url = waKonsultasiLink('id', full);
    expect(url.startsWith('https://wa.me/6285186800193?text=')).toBe(true);
    expect(text(url)).toBe(waKonsultasiText('id', full));
  });
});
