import { test, expect } from '@playwright/test';
import { manualnode } from '../pages/manualnode.js';

test.use({ storageState: 'auth.json' });

test('dashboard test', async ({ page }) => {
  const createnewworkflow = new manualnode(page);
  
  await page.goto('https://uiworkspace-alpha.y0.dev/dashboard');
  await page.waitForLoadState('networkidle');  
  await page.waitForTimeout(2000);            
  await createnewworkflow.workflow();          
 
});