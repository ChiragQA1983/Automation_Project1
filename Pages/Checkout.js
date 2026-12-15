import{test, expect}from'@playwright/test';

export default class Checkout {

    constructor(page)
    {
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginbutton=page.getByRole('button', { name: 'Login' });
        this.addtocartbtn=page.locator("//button[@id='add-to-cart-test.allthethings()-t-shirt-(red)']");
        this.containor=page.locator(".shopping_cart_link");
        this.checkout=page.locator("#checkout");
        this.firstname=page.locator('#first-name');
        this.lastname=page.locator('#last-name');
        this.zipcode=page.locator('#postal-code');
        this.continuebutton=page.locator('#continue');
        this.finish=page.locator('#finish');
        this.successmsg=page.locator('.complete-header');
        this.generatepdf=page.locator('#generate-pdf-order');
        this.goBack=page.locator('#back-to-products');
        this.producttitle=page.locator("//span[@class='title']");
    }


async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.waitForLoadState("domcontentloaded");
    
}

async Checkoutflow(username, password) 
{
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginbutton.click();
    await this.addtocartbtn.click();
    await this.containor.click();
    await this.checkout.click();
    await this.firstname.fill('John');
    await this.lastname.fill('Doe');
    await this.zipcode.fill('12345');
    await this.continuebutton.click();
    await this.finish.click();
    await expect(this.successmsg).toHaveText(/Thank you for your order!/);
    await this.generatepdf.click();
    await this.page.waitForTimeout(5000);

    await expect(this.goBack).toBeVisible();
    
    await this.goBack.click();

    await expect(this.producttitle).toHaveText('Products');
    
}
}