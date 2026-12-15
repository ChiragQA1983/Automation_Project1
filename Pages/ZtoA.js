import { test, expect } from '@playwright/test';

export default class ZtoAsort {

  constructor(page) {
    this.page = page;
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginbutton = page.getByRole('button', { name: 'Login' });
    this.atozsort = page.locator("//select[@class='product_sort_container']");
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.waitForLoadState("domcontentloaded");
  }

  async ZtoASort(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    //await this.loginbutton.click();
    await expect(page.locator('.inventory_list')).toBeVisible();
    await this.atozsort.selectOption('za');

  }
  async ValidateZtoASorting() {
    const productNames = await this.page.$$eval('.inventory_item_name', elements =>
      elements.map(element => element.textContent.trim())
    );

    expect(productNames).toEqual([...productNames].sort().reverse());
  }
}



