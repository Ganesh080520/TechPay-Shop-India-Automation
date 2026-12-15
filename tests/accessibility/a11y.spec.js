const { test, expect } = require('../../fixtures/shop');
const { AxeBuilder } = require('@axe-core/playwright');

test('IN-16 @a11y WCAG 2.2 AA automated catalog scan', async ({ page }, info) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  await info.attach('axe-results', {
    body: JSON.stringify({ violations: results.violations, incomplete: results.incomplete }, null, 2),
    contentType: 'application/json',
  });
  expect(results.violations.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.length }))).toEqual([]);
});

test('IN-28 @a11y header categories are reachable by keyboard', async ({ page, storefront }) => {
  await storefront.button('Logo').focus();
  const visited = [];
  for (let step = 0; step < 20; step++) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => ({
      inHeader: Boolean(document.activeElement?.closest('header')),
      text: document.activeElement?.textContent.trim(),
    }));
    if (!focused.inHeader) break;
    visited.push(focused.text);
  }
  expect(visited).toEqual(expect.arrayContaining(['Laptops', 'Desktops', 'Printers', 'Accessories', 'Peripherals']));
});
