const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.catalog = page.getByRole('heading', { name: 'Browse Catalog' });
    this.search = page.getByPlaceholder('Search laptops, printers…', { exact: true });
    this.store = page.getByRole('button', { name: /^Your store/ });
    this.storePicker = page.getByRole('textbox', { name: 'Select store' });
    this.details = this.main.getByRole('button', { name: 'View Details', exact: true });
    this.compare = this.main.getByRole('button', { name: 'Compare', exact: true });
  }

  async navigate() {
    await this.navigateTo('/in/');
    await expect(this.catalog).toBeVisible();
  }

  async selectStoreLocation(name) {
    const dismiss = this.button('Close contact form');
    let contactDismissals = 0;
    await this.page.addLocatorHandler(dismiss, async () => {
      await dismiss.click();
      contactDismissals++;
    });
    const option = this.page.getByRole('option', { name, exact: true });
    const select = async () => {
      if (!(await this.storePicker.isVisible())) await this.store.click({ timeout: 5000 });
      await this.storePicker.fill(name, { timeout: 5000 });
      await option.click({ timeout: 5000 });
      await expect(this.store).toHaveText(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\      await option.click({ timeout: 5000 });')), { timeout: 8000 });
    };
    try {
      await select();
    } catch (error) {
      if (contactDismissals === 0) throw error;
      // The contact form can interrupt selection before the store label updates.
      await select();
    }
  }

  async selectProductCategory(category) {
    await this.main.getByRole('button', {
      name: new RegExp('^' + category + ' ' + category + ' Browse '),
    }).click();
    await expect(this.main.getByText('Category: ' + category, { exact: true })).toBeVisible();
  }

  async executeSearch(query) {
    await this.search.fill(query);
    await this.search.press('Enter');
  }

  async openProduct() {
    await this.details.first().click();
    await expect(this.button('Download Tech Specs')).toBeVisible();
  }
}

module.exports = { HomePage };
