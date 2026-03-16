import { test, expect } from '@playwright/test';

test.describe('application routes', () => {
  test('home route renders login content', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL('http://localhost:5173/');
    await expect(
      page.getByText('Logg inn for å åpne video-velgeren')
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Logg inn' })
    ).toBeVisible();
  });

  test('protected player route redirects unauthenticated users away', async ({ page }) => {
    await page.goto('/player');

    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/\/player$/);
  });

  test('unknown route does not show the home page content', async ({ page }) => {
    await page.goto('/does-not-exist');

    await expect(
      page.getByText('Logg inn for å åpne video-velgeren')
    ).not.toBeVisible();
  });
});
