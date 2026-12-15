const { test, expect } = require('../../fixtures/shop');
const { FilterPage } = require('../../pages/FilterPage');
const { HomePage } = require('../../pages/HomePage');

test('IN-08 @regression manufacturer filter changes state and resets', async ({ page }) => {
  const home = new HomePage(page);
  const hp = new FilterPage(page).option('Manufacturer', 'HP');
  await hp.check();
  await expect(hp).toBeChecked();
  await expect(home.button('Remove HP')).toBeVisible();
  await home.button('Clear filters').click();
  await expect(hp).not.toBeChecked();
});

test('IN-09 @functional graphics card filter applies and removes a chip', async ({ page }) => {
  const home = new HomePage(page);
  const graphics = new FilterPage(page).option('Graphics Card', 'Integrated Graphics');
  await graphics.check();
  await expect(graphics).toBeChecked();
  await home.button('Remove Integrated Graphics').click();
  await expect(graphics).not.toBeChecked();
});

test('IN-21 @regression in-store inventory excludes cloud inventory cards', async ({ page }) => {
  const home = new HomePage(page);
  await home.selectStoreLocation('Gadgets Guru');
  const radio = home.main.getByRole('radio', { name: /^In Store \(/ });
  const labelText = await radio.evaluate(input => input.labels[0]?.textContent.trim());
  await home.main.getByText(labelText, { exact: true }).click();
  await expect(radio).toBeChecked();
  await expect(home.main.getByRole('button', { name: /^In Store Inventory .*View Details Compare/ }).first()).toBeVisible();
  await expect(home.main.getByRole('button', { name: /^Cloud Inventory .*View Details Compare/ })).toHaveCount(0);
});

test('IN-27 @functional minimum price excludes cheaper cards and can be reset', async ({ page, storefront }) => {
  const { parseINR } = require('../../helpers/prices');
  await storefront.selectStoreLocation('Unique World - Unique Towers');
  await storefront.selectProductCategory('Laptops');
  const minimum = page.getByRole('region', { name: /^Price(?: \(\d+\))?$/ }).getByRole('textbox', { name: 'Min' });
  await expect(minimum).toBeVisible();
  const original = await minimum.inputValue();
  const threshold = '70000';
  await minimum.fill(threshold);
  await minimum.press('Tab');
  await expect(minimum).toHaveValue('70,000');
  const cards = storefront.main.getByRole('button', { name: /Inventory .*View Details Compare/ });
  await expect.poll(async () => {
    const contents = await cards.allTextContents();
    return contents.length > 0 && contents.every(text => {
      const price = [...text.matchAll(/₹\s*[\d,]+\.\d{2}/g)].at(-1)?.[0];
      return price && parseINR(price) >= parseINR(threshold);
    });
  }).toBe(true);
  await storefront.button('Clear filters').click();
  await expect(minimum).toHaveValue(original);
});
