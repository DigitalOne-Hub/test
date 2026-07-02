import { test, expect } from '@playwright/test';

test.describe('Test Login Page', () => {
  test('should login successfully', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.getByLabel('Email').fill('exemple@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();

    const message = page.locator('#message');
    await expect(message).toHaveText('Login successful');
  });
});