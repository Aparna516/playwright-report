
import { test, expect } from '@playwright/test';

const URL = 'https://www.dizitalgini.com/';

test.describe('DizitalGini Landing Page - Desktop QA', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/DizitalGini/);
  });

  test('Verify landing page loads successfully', async ({ page }) => {
    await expect(page.locator('body')).toBeVisible();
    await expect(
      page.getByRole('navigation', { name: 'Main' })
    ).toBeVisible();
  });

  test('Verify How it works navigation', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'How it works' })
      .click();

    await expect(page).toHaveURL(/#how$/);
  });

  test('Verify Why it is different navigation', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: "Why it's different" })
      .click();

    await expect(page).toHaveURL(/#why$/);
  });

  test('Verify Free Tools navigation', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Free tools' })
      .click();

    await expect(page).toHaveURL(/\/tools/);
  });

  test('Verify Team navigation', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Team' })
      .click();

    await expect(page).toHaveURL(/\/team/);
  });

  test('Verify FAQ navigation', async ({ page }) => {
    await page.getByRole('link', { name: 'FAQ' }).click();

    await expect(page).toHaveURL(/#faq$/);
  });

  test('Verify Pricing slider', async ({ page }) => {
    const slider = page.getByRole('slider', {
      name: 'How many leads do you need?'
    });

    await slider.fill('10');
    await expect(slider).toHaveValue('10');

    await slider.fill('180');
    await expect(slider).toHaveValue('180');
  });

  test('Verify Start Free CTA navigation', async ({ page }) => {
    await page.getByRole('link', { name: 'Start free' }).first().click();

    await expect(page).toHaveURL(/\/register/);
  });

});
