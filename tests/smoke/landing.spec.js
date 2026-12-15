const { test, expect } = require('../../fixtures/shop');

test('IN-01 @smoke storefront shell and policy links', async ({ page }) => {
  await expect(page.getByRole('banner').getByRole('button', { name: 'Logo' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cookie Policy' })).toHaveAttribute('href', 'https://techpay.ai/cookie-policy/');
  await expect(page.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', 'https://techpay.ai/terms-and-conditions/');
});
