// auth.setup.js
import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
const fs = require('fs');


setup('authenticate user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/');
  await loginPage.loginWithEnv();

  await page.waitForURL(/dashboard|home/);

  await page.context().storageState({ path: 'auth.json' });
});