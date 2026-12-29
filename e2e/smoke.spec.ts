import { test, expect } from '@playwright/test';

test.use({ javaScriptEnabled: false });
for (const width of [375, 1440]) {
  test('SSR and viewport at ' + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const heading = page.getByRole('heading', { level: 1 }).first();
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText(/\S/);
    await expect(heading).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('preview-' + width + '.png'), fullPage: true });
  });
}
