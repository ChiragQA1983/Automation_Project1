
import { test } from '@playwright/test';
import ULLinkPractice from '../Pages/ULLinkPractice';

test('Validation of ULLinks', async ({ page }) => {

    const links = new ULLinkPractice(page);

    await links.goto();

    await links.courseullinksvalidation();

    await links.newtaburlvalidation();

});
