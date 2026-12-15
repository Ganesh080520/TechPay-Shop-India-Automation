const { chromium } = require('@playwright/test');
const { mkdir, writeFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const { HomePage } = require('../pages/HomePage');
const { baseURL, proxy, launchOptions } = require('../config/test-settings');

async function main() {
  const browser = await chromium.launch({ ...launchOptions, proxy });
  try {
    const page = await browser.newPage({ baseURL });
    await new HomePage(page).navigate();
    const elements = await page.locator('button, input, a, iframe, [role]').evaluateAll(nodes => nodes.map(node => ({
      tag: node.tagName.toLowerCase(),
      role: node.getAttribute('role'),
      title: node.getAttribute('title'),
      ariaLabel: node.getAttribute('aria-label'),
      placeholder: node.getAttribute('placeholder'),
      type: node.getAttribute('type'),
      visible: Boolean(node.getClientRects().length),
    })));
    const directory = resolve('artifacts/dom');
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'elements.json'), JSON.stringify(elements, null, 2));
    await writeFile(resolve(directory, 'aria-snapshot.txt'), await page.locator('body').ariaSnapshot());
    console.log(`Captured ${elements.length} rendered DOM entries and browser ARIA snapshot.`);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
