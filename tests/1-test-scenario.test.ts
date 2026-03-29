import { test, expect } from '@playwright/test';

test('Simple Form Demo should display entered message', async ({ page }, testInfo) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');

    await page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await expect(page).toHaveURL(/simple-form-demo/);
    await page.waitForLoadState('networkidle');

    const message = 'Welcome to TestMu AI';

    await page.getByPlaceholder('Please enter your Message').fill(message);
    await page.getByRole('button', { name: 'Get Checked Value' }).click();

    await expect(page.locator('#message')).toContainText(message);
    await page.screenshot({ path: testInfo.outputPath('1-test-scenario-final.png'), fullPage: true });
});