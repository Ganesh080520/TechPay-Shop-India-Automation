const { test: base, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

const test = base.extend({
  storefront: [async ({ page }, use) => {
    const storefront = new HomePage(page);
    await storefront.navigate();
    await use(storefront);
  }, { auto: true }],
});

module.exports = { test, expect };
