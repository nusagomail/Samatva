import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';
const waText = async (loc: import('@playwright/test').Locator) =>
  new URL((await loc.getAttribute('href')) ?? '').searchParams.get('text') ?? '';

test('service page asks about the service on WhatsApp', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-perorangan/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Jasa Negosiasi Hutang Perorangan: Cicilan Kembali Masuk Akal',
  );
  const ask = page.locator(`main ${WA}`, { hasText: 'Tanya Negosiasi Hutang Perorangan via WhatsApp' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await waText(ask)).toContain('*Negosiasi Hutang Perorangan*');
});

test('the consultation card opens WhatsApp directly, without a form', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-perusahaan/');
  const card = page.locator('[data-konsultasi-wa]');
  await expect(card.getByRole('heading', { name: 'Konsultasi langsung via WhatsApp' })).toBeVisible();
  await expect(card).toContainText('Nama perusahaan dan kota domisili');
  await expect(page.locator('form, input, select, textarea')).toHaveCount(0);

  const link = card.locator(WA);
  await expect(link).toHaveText('Konsultasi via WhatsApp');
  await expect(link).toHaveAttribute('target', '_blank');
  expect(await waText(link)).toBe('Halo Samatva, saya ingin konsultasi tentang *Negosiasi Hutang Perusahaan*.');
  const popup = page.waitForEvent('popup');
  await link.click();
  await (await popup).close();
});

test('home and contact use the general WhatsApp greeting', async ({ page }) => {
  for (const path of ['/', '/kontak/']) {
    await page.goto(path);
    const link = page.locator(`[data-konsultasi-wa] ${WA}`);
    expect(await waText(link)).toBe('Halo Samatva, saya ingin konsultasi tentang hutang saya.');
  }
});

test('english service page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/services/personal-debt-negotiation/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Personal Debt Negotiation: Repayments That Make Sense Again');
  const ask = page.locator(`main ${WA}`, { hasText: 'Ask about Personal Debt Negotiation on WhatsApp' }).first();
  expect(await waText(ask)).toContain('I would like a consultation about *Personal Debt Negotiation*');
  const card = await waText(page.locator(`[data-konsultasi-wa] ${WA}`));
  expect(card).toBe('Hello Samatva, I would like a consultation about *Personal Debt Negotiation*.');
});

test('breadcrumb navigates', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-perorangan/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Negosiasi Hutang Perorangan');
  await crumb.getByRole('link', { name: 'Layanan' }).click();
  await expect(page).toHaveURL(/\/layanan\/$/);
});

test('language switcher keeps the same service', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/layanan/negosiasi-hutang-perusahaan/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/services\/corporate-debt-negotiation\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home shows both services', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jasa Negosiasi Hutang untuk Perorangan dan Perusahaan');
  await expect(page.getByRole('link', { name: 'Lihat Layanan' })).toHaveAttribute('href', '/layanan/');
  const cards = page.locator('#layanan article');
  await expect(cards).toHaveCount(2);
  await cards.nth(1).getByRole('link', { name: 'Negosiasi Hutang Perusahaan', exact: true }).click();
  await expect(page).toHaveURL(/\/layanan\/negosiasi-hutang-perusahaan\/$/);
});

test('service cards are fully clickable', async ({ page }) => {
  await page.goto('/layanan/');
  const card = page.locator('main article').filter({ hasText: 'Negosiasi Hutang Perorangan' }).first();
  await card.scrollIntoViewIfNeeded();
  const box = (await card.boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + 20);
  await expect(page).toHaveURL(/\/layanan\/negosiasi-hutang-perorangan\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Debt Negotiation Service for Individuals and Companies');
  await expect(page.getByRole('heading', { name: 'Guides', exact: true })).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'What Is Debt Negotiation and When Do You Need It?' })).toHaveAttribute(
    'href',
    '/en/blog/what-is-debt-negotiation/',
  );
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-perorangan/');
  const item = page.locator('main details').first();
  await expect(item).not.toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item.locator('p')).toBeVisible();
});

test('contact page offers WhatsApp and phone without a map', async ({ page }) => {
  await page.goto('/kontak/');
  await expect(page.locator(`main ${WA}`).first()).toBeVisible();
  await expect(page.locator('main a[href="tel:+6285186800193"]')).toBeVisible();
  await expect(page.locator('main address')).toContainText('Gunung Sindur');
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('unknown url shows the bilingual 404 page', async ({ page }) => {
  const res = await page.goto('/tidak-ada-halaman-ini/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman Tidak Ditemukan');
  await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/en/');
});

test('fees page is in the menu and its buttons open WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.locator('header nav').getByRole('link', { name: 'Biaya', exact: true }).click();
  await expect(page).toHaveURL(/\/biaya-layanan\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Biaya Konsultasi Hutang dan Pendampingan Negosiasi');
  await expect(page.locator('[data-fee-plan]')).toHaveCount(2);
  await expect(page.locator('[data-fee-disclaimer]')).toContainText('tidak dijamin');

  const plans = page.locator(`[data-fee-plan] ${WA}`);
  await expect(plans).toHaveCount(2);
  expect(await waText(plans.nth(1))).toBe('Halo Samatva, saya ingin konsultasi gratis tentang layanan perusahaan.');
  const quote = page.locator(`main ${WA}`, { hasText: 'Minta Penawaran Khusus' });
  await expect(quote).toHaveAttribute('target', '_blank');
  await expect(page.locator('form, input, select, textarea')).toHaveCount(0);

  await page.goto('/en/fees/');
  await expect(page.locator(`main ${WA}`, { hasText: 'Request a Custom Quote' })).toBeVisible();
});
