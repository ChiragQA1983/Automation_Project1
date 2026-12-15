import{test, expect} from '@playwright/test';

export default class AddtoCart1 {

    constructor(page) {
        this.page = page;

       this.username = page.getByPlaceholder('Username');
       this.password = page.getByPlaceholder('Password');
       this.loginbutton=page.getByRole('button', { name: 'Login' });
       this.InventoryItems=page.locator('.inventory_item_name');
       this.sauceLabOneSie=this.InventoryItems.filter({ hasText: 'Sauce Labs Onesie' }); 
       this.addtocartbutton=page.locator("#add-to-cart-sauce-labs-onesie")
       this.removebutton=page.locator("#remove-sauce-labs-onesie")
       
    }
      
    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async addandremovecart(username, password) 
    {
       await this.username.fill(username);
       await this.password.fill(password);
       await this.loginbutton.click();
       //await expect(this.InventoryItems).toBeVisible();
       await expect(this.InventoryItems).toHaveCount(6);
       
       await this.addtocartbutton.click();
       await expect(this.removebutton).toBeVisible();
       await this.removebutton.click();
       await expect(this.addtocartbutton).toBeVisible();

    }

}
