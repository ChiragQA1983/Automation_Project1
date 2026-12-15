import { test, expect } from '@playwright/test';

export default class Atozsort {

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

  async AtoZSort(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginbutton.click();
    await this.atozsort.selectOption('az');

  }
  async ValidateAtoZSorting() {
    const productNames = await this.page.$$eval('.inventory_item_name', elements =>
      elements.map(element => element.textContent.trim())
    );

    expect(productNames).toEqual([...productNames].sort());
  }
}


