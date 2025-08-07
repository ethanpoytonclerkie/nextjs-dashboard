import { test, expect } from '@playwright/test';

test('docstab', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();

  const header = await page.getByRole('heading', { name: 'IntroductionDirect link to' })
  await expect(header).toBeVisible()
});