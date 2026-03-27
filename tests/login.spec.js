import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';

test('User logs in using env credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/');

  await loginPage.loginWithEnv();

  await expect(page).toHaveURL(/dashboard|home/);
});
