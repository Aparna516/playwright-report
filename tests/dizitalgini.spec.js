import { test, expect } from '@playwright/test';

test('LP-002 - Logo and Header UI Testing', async ({ page }) => {
  await page.goto('https://www.dizitalgini.com/');

  // Verify logo visibility
  const logo = page.locator('header img').first();
  await expect(logo).toBeVisible();

  // Verify navigation links
  const navItems = [
    'How it works',
    "Why it's different",
    'Free tools',
    'Pricing',
    'Team',
    'FAQ'
  ];

  for (const item of navItems) {
    await expect(
      page.getByRole('link', { name: item }).first()
    ).toBeVisible();
  }

  // Verify Sign in and Start free buttons/links
  await expect(
    page.getByText('Sign in', { exact: true }).first()
  ).toBeVisible();

  await expect(
    page.getByText('Start free', { exact: true }).first()
  ).toBeVisible();

  await page.screenshot({
    path: 'test-results/landing-header.png',
    fullPage: true
  });
});