import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';
const waText = async (loc: import('@playwright/test').Locator) =>
  new URL((await loc.getAttribute('href')) ?? '').searchParams.get('text') ?? '';

test('service page asks about the service on WhatsApp', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-individu/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Jasa Negosiasi Hutang Individu: Cicilan yang Kembali Masuk Akal',
  );
  const ask = page.locator(`main ${WA}`, { hasText: 'Tanya Negosiasi Hutang Individu via WhatsApp' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await waText(ask)).toContain('*Negosiasi Hutang Individu*');
});

test('the consultation is only sent once the required fields are filled in', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-korporasi/');
  const box = page.locator('[data-konsul]');
  const link = box.locator('[data-konsul-link]');
  const error = box.locator('[data-konsul-error]');

  // The client type is preset on a service page, so no choice is shown and the company is asked for.
  await expect(box.getByRole('radiogroup', { name: 'Anda mengajukan sebagai' })).toHaveCount(0);
  await expect(box.getByLabel('Nama perusahaan')).toBeVisible();

  await link.click();
  await expect(error).toBeVisible();
  await expect(box.getByLabel('Nama', { exact: true })).toBeFocused();
  await expect(box.getByLabel('Nama', { exact: true })).toHaveAttribute('aria-invalid', 'true');

  await box.getByLabel('Nama', { exact: true }).fill('Andi Pratama');
  await box.getByLabel('Nama perusahaan').fill('CV Maju Jaya');
  await box.getByLabel('Kota domisili').fill('Kabupaten Bogor');
  await box.locator('label', { hasText: 'Kredit modal kerja' }).click();
  await box.locator('label', { hasText: 'Leasing / multifinance' }).click();
  await box.getByLabel('Jumlah kreditur').selectOption('2–3');
  await box.locator('label', { hasText: 'Menunggak kurang dari 3 bulan' }).click();
  await box.getByLabel(/Cerita singkat/).fill('Omzet turun sejak awal tahun.');

  const msg = await waText(link);
  expect(msg).toContain('*Layanan: Negosiasi Hutang Korporasi*');
  expect(msg).toContain('Jenis klien: Korporasi / badan usaha\nNama: Andi Pratama\nPerusahaan: CV Maju Jaya\nDomisili: Kabupaten Bogor');
  expect(msg).toContain('Jenis hutang: Kredit modal kerja, Leasing / multifinance');
  expect(msg).toContain('Jumlah kreditur: 2–3');
  expect(msg).toContain('Kondisi pembayaran: Menunggak kurang dari 3 bulan');
  expect(msg).toContain('Cerita singkat: Omzet turun sejak awal tahun.');
  expect(msg).not.toContain('Perkiraan total hutang');

  const popup = page.waitForEvent('popup');
  await link.click();
  await expect(error).toBeHidden();
  await (await popup).close();
});

test('the client type switch changes the debt options on the home form', async ({ page }) => {
  await page.goto('/');
  const box = page.locator('#konsultasi');
  await expect(box.getByLabel('Nama perusahaan')).toBeHidden();
  await expect(box.locator('label', { hasText: 'Kartu kredit' })).toBeVisible();
  await expect(box.locator('label', { hasText: 'Kredit modal kerja' })).toBeHidden();

  await box.locator('label', { hasText: 'Korporasi / badan usaha' }).click();
  await expect(box.getByLabel('Nama perusahaan')).toBeVisible();
  await expect(box.locator('label', { hasText: 'Kartu kredit' })).toBeHidden();
  await box.locator('label', { hasText: 'Kredit modal kerja' }).click();
  const msg = await waText(box.locator('[data-konsul-link]'));
  expect(msg).toContain('Jenis klien: Korporasi / badan usaha');
  expect(msg).toContain('Jenis hutang: Kredit modal kerja');
  expect(msg).not.toContain('*Layanan:');
});

test('english service page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/services/personal-debt-negotiation/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Personal Debt Negotiation: Repayments That Make Sense Again');
  const ask = page.locator(`main ${WA}`, { hasText: 'Ask about Personal Debt Negotiation on WhatsApp' }).first();
  expect(await waText(ask)).toContain('I would like a consultation about *Personal Debt Negotiation*');
  const form = await waText(page.locator('[data-konsul-link]'));
  expect(form).toContain('*Service: Personal Debt Negotiation*\nClient type: Individual');
});

test('breadcrumb navigates', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-individu/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Negosiasi Hutang Individu');
  await crumb.getByRole('link', { name: 'Layanan' }).click();
  await expect(page).toHaveURL(/\/layanan\/$/);
});

test('language switcher keeps the same service', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/layanan/negosiasi-hutang-korporasi/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/services\/corporate-debt-negotiation\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home shows both services', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jasa Negosiasi Hutang untuk Individu dan Korporasi');
  await expect(page.getByRole('link', { name: 'Lihat Layanan' })).toHaveAttribute('href', '/layanan/');
  const cards = page.locator('#layanan article');
  await expect(cards).toHaveCount(2);
  await cards.nth(1).getByRole('link', { name: 'Negosiasi Hutang Korporasi', exact: true }).click();
  await expect(page).toHaveURL(/\/layanan\/negosiasi-hutang-korporasi\/$/);
});

test('service cards are fully clickable', async ({ page }) => {
  await page.goto('/layanan/');
  const card = page.locator('main article').filter({ hasText: 'Negosiasi Hutang Individu' }).first();
  await card.scrollIntoViewIfNeeded();
  const box = (await card.boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + 20);
  await expect(page).toHaveURL(/\/layanan\/negosiasi-hutang-individu\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Debt Negotiation Services for Individuals and Companies');
  await expect(page.getByRole('heading', { name: 'Guides', exact: true })).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'What Is Debt Negotiation and When Do You Need It' })).toHaveAttribute(
    'href',
    '/en/blog/what-is-debt-negotiation/',
  );
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-individu/');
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
