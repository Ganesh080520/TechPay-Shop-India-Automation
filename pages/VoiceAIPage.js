const { BasePage } = require('./BasePage');

class VoiceAIPage extends BasePage {
  constructor(page) {
    super(page);
    this.launch = this.button('Talk to AISA');
    this.contact = page.getByRole('dialog').filter({ has: this.button('Close contact form') });
    this.close = this.button('Close AISA assistant');
    this.frame = page.locator('iframe[title="AISA voice assistant"]');
    this.session = this.frame.contentFrame();
  }
}

module.exports = { VoiceAIPage };
