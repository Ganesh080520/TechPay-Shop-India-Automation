const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  async addProductToCart() {
    await this.button('Add to cart').click();
    await expect(this.page.getByRole('button', { name: /^Added to cart \(1\)$/ })).toBeVisible();
  }

  async navigateToCart() {
    await this.button('Shopping cart').click();
  }
}

module.exports = { ProductPage };
