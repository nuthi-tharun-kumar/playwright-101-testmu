import { test, expect } from '@playwright/test';

test('Input Form Submit should validate errors and submit successfully', async ({ page }, testInfo) => {
    test.setTimeout(60000);

    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.getByRole('link', { name: 'Input Form Submit' }).click();
    await expect(page).toHaveURL(/input-form-demo/);
    await page.waitForLoadState('networkidle');

    const form = page.locator('#seleniumform');

    await form.getByRole('button', { name: 'Submit' }).click();
    const validationMessage = await form.locator('#name').evaluate((el) => (el as HTMLInputElement).validationMessage);
    expect(validationMessage).toMatch(/Please fill in the fields|Please fill out this field\.|Fill out this field/i);

    await form.locator('#name').fill('Tharun kumar Nuthi');
    await form.locator('#inputEmail4').fill('tharun.kumar@example.com');
    await form.locator('#inputPassword4').fill('Password@123');
    await form.locator('#company').fill('Test Company');
    await form.locator('#websitename').fill('https://example.com');
    await form.locator('select[name="country"]').selectOption({ label: 'United States' });
    await form.locator('#inputCity').fill('New York');
    await form.locator('#inputAddress1').fill('123 Main St');
    await form.locator('#inputAddress2').fill('Apt 4B');
    await form.locator('#inputState').fill('NY');
    await form.locator('#inputZip').fill('10001');

    await form.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Thanks for contacting us, we will get back to you shortly.')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('3-test-scenario-final.png') });
});