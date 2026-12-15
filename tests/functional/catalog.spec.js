const { test, expect } = require('../../fixtures/shop');
const { HomePage } = require('../../pages/HomePage');

test('IN-02 @functional select Gadgets Guru from the store picker', async ({ page }) => {
  await new HomePage(page).selectStoreLocation('Gadgets Guru');
});

for (const [id, category] of [
  ['03', 'Laptops'], ['04', 'Desktops'], ['05', 'Printers'],
  ['06', 'Accessories'], ['07', 'Peripherals'],
]) {
  test(`IN-${id} @functional browse ${category}`, async ({ page }) => {
    await new HomePage(page).selectProductCategory(category);
    await expect(page.getByText(/^(Showing \d+ products?\.|No products match these filters\.)$/)).toBeVisible();
  });
}

test('IN-10 @negative unknown search renders an empty state', async ({ page }) => {
  const home = new HomePage(page);
  await home.executeSearch('qa-no-product-zxq-50629');
  await expect(page.getByText(/No products (match|found)/).first()).toBeVisible();
  await expect(home.details).toHaveCount(0);
});

test('IN-11 @functional comparison opens with two selected products', async ({ page }) => {
  const home = new HomePage(page);
  const heading = page.getByRole('heading', { name: 'Compare', exact: true });
  const slots = count => page.getByText(count + ' of 4 slots used', { exact: true });
  await home.compare.nth(1).click();
  await expect(heading).toBeVisible();
  await expect(slots(1)).toBeVisible();
  await home.button('Browse products').click();
  await home.compare.first().click();
  await expect(slots(2)).toBeVisible();
  await expect(page.getByRole('button', { name: /^Remove .+ from comparison$/ })).toHaveCount(2);
});

test('IN-12 @ui product gallery and specifications', async ({ page }) => {
  const home = new HomePage(page);
  await home.openProduct();
  const second = page.getByRole('tab', { name: /^Image 2 of / });
  await second.click();
  await expect(second).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('navigation', { name: 'Jump to specifications' })).toBeVisible();
  await expect(home.button('Warranty & Additional Information')).toBeVisible();
});

test('IN-20 @functional Victus search returns matching catalog products', async ({ page }) => {
  const home = new HomePage(page);
  await home.selectStoreLocation('Gadgets Guru');
  await home.executeSearch('Victus');
  await expect(page).toHaveURL(/[?&]q=Victus(?:&|$)/i);
  const matchingCard = home.main.getByRole('button', { name: /Inventory .*Victus.*View Details Compare/i });
  await expect(matchingCard.first()).toBeVisible();
});

test('IN-22 @functional switch to Unique World and load its catalog', async ({ page }) => {
  const home = new HomePage(page);
  await home.selectStoreLocation('Unique World - Unique Towers');
  await home.selectProductCategory('Laptops');
  await expect(home.details.first()).toBeVisible();
});

test('IN-24 @functional product warranty expands with a duration', async ({ page, storefront }) => {
  await storefront.openProduct();
  const name = 'Warranty & Additional Information';
  await storefront.button(name).click();
  await expect(storefront.button(name)).toHaveAttribute('aria-expanded', 'true');
  const warranty = page.getByRole('region', { name, exact: true });
  await expect(warranty.getByText('Warranty:', { exact: true })).toBeVisible();
  await expect(warranty.getByText(/\d+\s*(?:years?|months?)/i).first()).toBeVisible();
});

test('IN-29 @functional product specifications download a nonempty document', async ({ page, storefront }) => {
  const { stat } = require('node:fs/promises');
  await storefront.openProduct();
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    storefront.button('Download Tech Specs').click(),
  ]);
  expect(await download.failure()).toBeNull();
  expect((await stat(await download.path())).size).toBeGreaterThan(0);
  expect(download.suggestedFilename()).toBeTruthy();
});
