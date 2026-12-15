const { BasePage } = require('./BasePage');

class AuthPage extends BasePage {
  constructor(page) {
    super(page);
    this.phone = page.getByPlaceholder('Enter your phone number', { exact: true });
    this.requestOtp = this.button('Get OTP');
  }

  async openFromProfile() {
    await this.button('Profile Icon').click();
    await this.page.getByRole('menuitem', { name: 'Sign Up / Sign In', exact: true }).click();
  }
}

module.exports = { AuthPage };
