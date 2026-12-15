const baseURL = process.env.TECHPAY_BASE_URL || 'https://shop.techpay.ai';
const proxy = process.env.PLAYWRIGHT_PROXY_SERVER
  ? { server: process.env.PLAYWRIGHT_PROXY_SERVER }
  : undefined;
const launchOptions = { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE };

module.exports = { baseURL, proxy, launchOptions };
