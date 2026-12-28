import { test, expect } from '@playwright/test';

/**
 * Smoke test against the production build (see playwright.smoke.config.ts).
 * Regression test for #47: bundling issues only show up in the built site,
 * where a Firebase init failure leaves /host blank.
 */
test('/host shows the login screen without any runtime error', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/host/');

  // Soft assertion, so that the runtime errors are reported too
  await expect
    .soft(page.getByRole('button', { name: 'Se connecter avec Google' }))
    .toBeVisible();
  expect(errors).toEqual([]);
});
