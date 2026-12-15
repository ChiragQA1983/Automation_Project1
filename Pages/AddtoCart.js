
import { test, expect } from '@playwright/test';

export default class AddtoCart {

    constructor(page) {
        this.page = page;

        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginbutton = page.getByRole('button', { name: 'Login' });

        // Product-specific locator
        this.SauceLabsBikeLight = page.locator('.inventory_item')
            .filter({ hasText: 'Sauce Labs Bike Light' });

        // Add to Cart button for Bike Light
        this.AddtoCartbutton = this.SauceLabsBikeLight
            .getByRole('button', { name: 'Add to cart' });

        // Remove button for Bike Light
        this.Removebutton = this.SauceLabsBikeLight
            .getByRole('button', { name: 'Remove' });
    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();
    }
}
