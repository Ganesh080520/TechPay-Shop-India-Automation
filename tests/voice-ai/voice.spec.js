const { test, expect } = require('../../fixtures/shop');
const { VoiceAIPage } = require('../../pages/VoiceAIPage');

test('IN-15 @voice keyboard launches and closes the AISA voice shell', async ({ page }) => {
  const voice = new VoiceAIPage(page);
  await voice.launch.press('Enter');
  if (await voice.contact.isVisible()) {
    await expect(voice.contact.getByRole('textbox').first()).toBeVisible();
    await voice.contact.getByRole('button', { name: 'Close contact form' }).click();
    await expect(voice.contact).toBeHidden();
    await voice.launch.press('Enter');
  }
  await expect(voice.frame).toBeVisible();
  await expect(voice.frame).toHaveAttribute('allow', /\bmicrophone\b/);
  await voice.close.click();
  await expect(voice.frame).toBeHidden();
  await expect(voice.launch).toBeVisible();
});

test('IN-26 @voice embedded video toggle and end-session controls', async ({ page }) => {
  const voice = new VoiceAIPage(page);
  await voice.launch.press('Enter');
  await expect(voice.frame).toBeVisible();
  try {
    const hide = voice.session.getByRole('button', { name: 'Hide video', exact: true });
    const show = voice.session.getByRole('button', { name: 'Show video', exact: true });
    await expect(hide).toHaveAttribute('aria-pressed', 'false');
    await hide.click();
    await expect(show).toHaveAttribute('aria-pressed', 'true');
    await show.click();
    await expect(hide).toHaveAttribute('aria-pressed', 'false');
    await voice.session.getByRole('button', { name: 'End chat', exact: true }).click();
    await expect(voice.session.getByRole('button', { name: 'Talk to AISA', exact: true })).toBeVisible();
  } finally {
    await voice.close.click();
  }
  await expect(voice.launch).toBeVisible();
});
