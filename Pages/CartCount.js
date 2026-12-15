import{test, expect} from '@playwright/test';

export default class CartCount {

    constructor(page) {
        this.page =page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginbutton=page.getByRole('button', { name: 'Login' });
        this.inventoryitems=page.locator('.inventory_item_name');
        this.saucelabsbacklight=this.inventoryitems.filter({ hasText: 'Sauce Labs Bike Light' });
        this.AddtoCartbacklight=page.locator("#add-to-cart-sauce-labs-bike-light");
        this.cartcotainer=page.locator(".shopping_cart_link");
        this.AddtoCartbolttshirt=page.locator("#add-to-cart-sauce-labs-bolt-t-shirt");

    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async CartCount(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();

        await expect(this.inventoryitems).toHaveCount(6);
        await expect(this.saucelabsbacklight).toBeVisible();
        await this.AddtoCartbacklight.click();

        await this.AddtoCartbolttshirt.click();
        
        await expect(this.cartcotainer).toHaveText('2');

    }

}
