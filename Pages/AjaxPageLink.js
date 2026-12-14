
import { expect } from "@playwright/test";

export default class AjaxPageLink {

    
constructor(page) {

    this.page = page;

    this.headingtext = page.getByRole('heading', {
        name: 'Hidden Elements & AJAX'
    });

    // Use accessible name to identify the correct input
    this.inputbox1 = page.getByRole('textbox', {
        name: 'Input Box 1:'
    });

    this.inputbox2 = page.locator("#input2").first();

    this.toggleinputbutton = page.locator("#toggleInput");

    this.statusmsg = page.locator("#statusLabel");

    page.on('requestfailed', request => {
    console.log(
        'FAILED REQUEST:',
        request.url(),
        request.failure()?.errorText
    );
});

page.on('response', response => {
    if (response.status() >= 400) {
        console.log(
            'HTTP ERROR:',
            response.status(),
            response.url()
        );
    }
});
}

    // Launch URL
    async goto() {

        await this.page.goto(
            'https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html',
            { waitUntil: 'domcontentloaded' }
        );

    }

    async hiddenElementValidation() {

    await expect(this.headingtext).toBeVisible();

    // Step 1: Fill Input Box 1
    await this.inputbox1.fill('Chirag');

    await expect(this.statusmsg).toContainText('Ready');

    // Step 2: Verify Input Box 2 is initially hidden
    await expect(this.inputbox2).toBeHidden();

    console.log('PASS: Input Box 2 is initially hidden');

    // Step 3: Click Toggle button ONLY ONCE
    await this.toggleinputbutton.click();

    // Step 4: Wait for Input Box 2 to become visible
    await expect(this.inputbox2).toBeVisible({
        timeout: 10000
    });

    // Step 5: Verify status
    await expect(this.statusmsg).toContainText(
        /Input Box 2 Shown/i
    );

    console.log('PASS: Input Box 2 is visible');

    // Step 6: Fill Input Box 2
    await this.inputbox2.fill('Bhatt');

    // Step 7: Click Toggle again to hide it
    await this.toggleinputbutton.click();

    await expect(this.inputbox2).toBeHidden({
        timeout: 10000
    });

    await expect(this.statusmsg).toContainText(
        /Input Box 2 hidden/i
    );

    console.log('PASS: Input Box 2 is hidden again');
}
}
