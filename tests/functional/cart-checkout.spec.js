const { test, expect } = require('../../fixtures/shop');
const { CartPage } = require('../../pages/CartPage');

test('IN-13 @negative empty cart has no checkout action', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.button('Shopping cart').click();
  await expect(cart.empty).toBeVisible();
  await expect(cart.checkout).toHaveCount(0);
});
