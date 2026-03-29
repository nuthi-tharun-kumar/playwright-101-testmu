import { test, expect } from '@playwright/test';

test('Drag and Drop Sliders should set Default value 15 slider to 95', async ({ page }, testInfo) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');

    await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    await expect(page).toHaveURL(/drag-drop-range-sliders-demo/);
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: 'Slider Demo' })).toBeVisible();
    await expect(page.getByText('Default value 15')).toBeVisible();

    const slider = page.locator('#slider3 input[type="range"]');
    await slider.fill('95');

    await expect(page.locator('#rangeSuccess')).toHaveText('95');
    await page.screenshot({ path: testInfo.outputPath('2-test-scenario-final.png'), fullPage: true });
});