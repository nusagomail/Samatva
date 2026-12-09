import { test, expect } from '@playwright/test';

test('language switcher keeps the page', async ({ page }) => {
  await page.goto('/layanan/negosiasi-hutang-perorangan/');
  await page.locator('nav[aria-label] a[hreflang="en"]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/services\/personal-debt-negotiation\/$/);

  await page.goto('/en/about/');
  await page.locator('nav[aria-label] a[hreflang="id"]:visible').first().click();
  await expect(page).toHaveURL(/\/tentang-kami\/$/);
});

test('language switcher falls back to blog index', async ({ page }) => {
  await page.goto('/blog/satu-bahasa/');
  await page.locator('nav[aria-label] a[hreflang="en"]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/blog\/$/);
});

for (const width of [320, 360, 768]) {
  test.describe(`language switcher at ${width}px`, () => {
    test.use({ viewport: { width, height: 700 }, deviceScaleFactor: 1 });

    test('is visible in the header without opening the menu', async ({ page }) => {
      await page.goto('/');
      const en = page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]');
      await expect(en).toBeVisible();
      const box = (await en.boundingBox())!;
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      await en.click();
      await expect(page).toHaveURL(/\/en\/$/);
    });
  });
}
