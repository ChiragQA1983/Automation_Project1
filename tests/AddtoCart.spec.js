
import { test, expect } from '@playwright/test';
import AddtoCart from '../Pages/AddtoCart';

test('Add to Cart Functionality', async ({ page }) => {

    const addtocart = new AddtoCart(page);

    await addtocart.goto();

    await addtocart.login('standard_user', 'secret_sauce');

    // Verify Bike Light is visible
    await expect(addtocart.SauceLabsBikeLight).toBeVisible();

    // Click Add to Cart
    await addtocart.AddtoCartbutton.click();

    // Verify Remove button is visible
    await expect(addtocart.Removebutton).toBeVisible();

    await expect(addtocart.Removebutton).toHaveText('Remove');

});
