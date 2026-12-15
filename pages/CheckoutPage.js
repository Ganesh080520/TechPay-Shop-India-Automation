const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.guestGate = page.getByRole('dialog').filter({ hasText: 'Authentication Required' });
    this.signIn = this.guestGate.getByRole('button', { name: 'Sign In', exact: true });
    this.dismiss = this.guestGate.getByRole('button', { name: '', exact: true });
  }
}

module.exports = { CheckoutPage };
