import { test, expect } from '@playwright/test';

test("ZtoA sorting", async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    const itemNames = await page.locator('.inventory_item_name').allTextContents();
    const sortedNames = [...itemNames].sort((a, b) => b.localeCompare(a));

    expect(itemNames).toEqual(sortedNames);
});
