class BasePage {
  constructor(page) {
    this.page = page;
    this.main = page.getByRole('main');
  }

  button(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  async navigateTo(path) {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }
}

module.exports = { BasePage };
