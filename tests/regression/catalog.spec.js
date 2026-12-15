const { test, expect } = require('../../fixtures/shop');
const { HomePage } = require('../../pages/HomePage');

test('IN-23 @regression pagination marks the current page', async ({ page }) => {
  const home = new HomePage(page);
  await home.selectStoreLocation('Gadgets Guru');
  await home.selectProductCategory('Laptops');
  const secondPage = home.main.getByRole('button', { name: '2', exact: true });
  await secondPage.click();
  await expect(secondPage).toHaveAttribute('aria-current', 'page');
  await expect(home.details.first()).toBeVisible();
});
