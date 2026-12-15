const { BasePage } = require('./BasePage');

class FilterPage extends BasePage {
  option(group, option) {
    const section = new RegExp('^' + group + '(?: \\(\\d+\\))?$');
    return this.page.getByRole('region', { name: section })
      .getByRole('checkbox', { name: option, exact: true });
  }
}

module.exports = { FilterPage };
