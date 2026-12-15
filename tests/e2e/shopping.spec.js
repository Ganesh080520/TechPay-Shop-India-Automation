const { test, expect } = require('../../fixtures/shop');
const { HomePage } = require('../../pages/HomePage');
const { ProductPage } = require('../../pages/ProductPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');

test('IN-14 @e2e guest catalog-to-cart, auth gate and cleanup', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  await home.openProduct();
  await product.addProductToCart();
  await product.navigateToCart();
  await expect(cart.main.getByText('You have 1 item in your cart', { exact: true })).toBeVisible();
  await expect(cart.main.getByText('Total', { exact: true })).toBeVisible();
  try {
    await cart.proceedToCheckout();
    await expect(checkout.signIn).toBeVisible();
  } finally {
    const close = checkout.dismiss;
    if (await close.isVisible()) await close.click();
    await cart.button('Delete').click();
    await expect(cart.empty).toBeVisible();
  }
});

test('IN-25 @e2e quantity two reconciles to the displayed cart total', async ({ page, storefront }) => {
  const { parseINR, assertPriceBreakdown } = require('../../helpers/prices');
  await storefront.openProduct();
  const unit = storefront.main.getByText(/^₹\s*[\d,]+\.\d{2}$/).first();
  const price = parseINR(await unit.innerText());
  expect(price).toBeGreaterThan(0);
  // The deployed quantity button has no accessible name. See IN-D02.
  const increase = storefront.main.locator('button').filter({ has: page.locator('svg.icon-tabler-plus') });
  await increase.click();
  await expect(increase.locator('..').getByText('2', { exact: true })).toBeVisible();
  await storefront.button('Add to cart').click();
  await expect(page.getByRole('button', { name: /^Added to cart/ })).toBeVisible();
  const cart = new CartPage(page);
  await cart.button('Shopping cart').click();
  await expect(cart.button('Delete')).toBeVisible();
  try {
    await expect(cart.main.getByText(/ x2$/)).toBeVisible();
    const row = label => cart.main.getByText(label, { exact: true }).locator('..');
    const subtotal = parseINR(await row('Subtotal').getByText(/^₹/).innerText());
    const delivery = parseINR(await row('Delivery Charges').getByText(/^(?:₹\s*)?[\d,.]+$/).innerText());
    const total = parseINR(await row('Total').getByText(/^₹/).innerText());
    expect(subtotal).toBe(price * 2);
    await expect(row('Techpay Platform Fee').getByText('Free', { exact: true })).toBeVisible();
    expect(assertPriceBreakdown({ base: subtotal, tax: 0, delivery, payable: total })).toBe(true);
  } finally {
    await cart.button('Delete').click();
    await expect(cart.empty).toBeVisible();
  }
});
