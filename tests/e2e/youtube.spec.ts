import { test, expect } from '@playwright/test';

const URL = '/blog/satu-bahasa/';
const ID = 'aqz-KE-bpKQ';

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('youtube facade is a real link', async ({ page }) => {
    await page.goto(URL);
    const a = page.locator('a.yt');
    await expect(a).toHaveAttribute('href', `https://www.youtube.com/watch?v=${ID}`);
    await expect(page.locator('iframe')).toHaveCount(0);
  });
});

test('youtube facade becomes an iframe on click', async ({ page }) => {
  await page.goto(URL);
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('a.yt').click();
  await expect(page.locator(`iframe[src*="youtube-nocookie.com/embed/${ID}"]`)).toHaveCount(1);
});
