const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.empty = this.main.getByText('No items in cart.', { exact: true });
    this.checkout = this.button('Continue Checkout');
  }

  async proceedToCheckout() {
    await this.checkout.click();
  }
}

module.exports = { CartPage };
