import { describe, it, expect } from 'vitest';
import { waLink } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo Samatva, saya ingin konsultasi tentang hutang saya.');
    expect(text(waLink('id', 'Negosiasi Hutang Perorangan'))).toBe(
      'Halo Samatva, saya ingin konsultasi tentang *Negosiasi Hutang Perorangan*.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello Samatva, I would like a consultation about my debts.');
    expect(text(waLink('en', 'Corporate Debt Negotiation'))).toBe(
      'Hello Samatva, I would like a consultation about *Corporate Debt Negotiation*.',
    );
  });
});
