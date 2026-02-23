import { test, expect } from '@playwright/test';

test('verify futuristic landing page', async ({ page }) => {
  await page.goto('http://localhost:4173');

  // Verify Title
  await expect(page).toHaveTitle(/Homely | Antigravity Travel/);

  // Verify Branding
  await expect(page.locator('nav').locator('text=Homely.')).toBeVisible();

  // Verify Hero Heading
  await expect(page.locator('h1').locator('text=Antigravity Skill')).toBeVisible();

  // Verify Hero Button
  await expect(page.locator('text=Defy Gravity Now')).toBeVisible();

  // Verify Search Panel
  await expect(page.locator('text=LOCATION')).toBeVisible();
  await expect(page.locator('text=CHECK IN')).toBeVisible();

  // Verify Featured Skills
  await expect(page.locator('text=Master the Elements')).toBeVisible();
  await expect(page.locator('text=Basic Levitation')).toBeVisible();

  // Take a screenshot
  await page.screenshot({ path: 'frontend-screenshot.png', fullPage: true });
});
