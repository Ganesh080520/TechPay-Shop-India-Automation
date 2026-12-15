const { test, expect } = require('../../fixtures/shop');
const { HomePage } = require('../../pages/HomePage');

test('IN-19 @regression zero search results must not display a positive count', async ({ page }) => {
  const home = new HomePage(page);
  await home.selectStoreLocation('Gadgets Guru');
  await home.executeSearch('qa-no-product-zxq-50629');
  await expect(page.getByText('No products found for Gadgets Guru', { exact: true })).toBeVisible();
  await expect(page.getByText(/^Showing [1-9][0-9]* products?\.$/)).toHaveCount(0);
});
