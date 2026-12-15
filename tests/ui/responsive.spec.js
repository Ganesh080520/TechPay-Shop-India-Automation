const { test, expect } = require('../../fixtures/shop');
const { devices } = require('@playwright/test');

test.describe('mobile viewport', () => {
  const { defaultBrowserType, ...mobile } = devices['Pixel 7'];
  test.use(mobile);
  test('IN-17 @ui @ux catalog does not overflow the viewport', async ({ page }) => {
    const width = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(width.content).toBeLessThanOrEqual(width.viewport + 1);
  });
});
