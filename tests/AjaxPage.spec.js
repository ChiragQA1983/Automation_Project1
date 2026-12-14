import { test } from '@playwright/test';
import AjaxPageLink from '../Pages/AjaxPageLink';

// Temporary diagnostic setting
test.use({
    ignoreHTTPSErrors: true
});

test('Validation of AJAX Hidden Elements', async ({ page }) => {

    page.on('console', message => {
        if (message.type() === 'error') {
            console.log('BROWSER CONSOLE ERROR:', message.text());
        }
    });

    page.on('pageerror', error => {
        console.log('JAVASCRIPT PAGE ERROR:', error.message);
    });

    const ajax = new AjaxPageLink(page);

    await ajax.goto();

    await ajax.hiddenElementValidation();
});