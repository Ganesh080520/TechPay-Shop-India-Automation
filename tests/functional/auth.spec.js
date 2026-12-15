const { test, expect } = require('../../fixtures/shop');
const { AuthPage } = require('../../pages/AuthPage');

test('IN-18 @negative empty phone displays inline validation', async ({ page }) => {
  const login = new AuthPage(page);
  await login.openFromProfile();
  await expect(login.phone).toHaveAttribute('type', 'tel');
  await expect(login.phone).toHaveValue('');
  await login.requestOtp.click();
  await expect(page.getByText('Enter a valid international phone number', { exact: true })).toBeVisible();
});
