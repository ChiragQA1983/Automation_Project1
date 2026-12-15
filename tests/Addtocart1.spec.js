import { test, expect } from '@playwright/test';
import AddtoCart1 from '../Pages/AddtoCart1';

test('Add and Remove from Cart', async ({ page }) => {
    const addtoCart1 = new AddtoCart1(page);

    await addtoCart1.goto();
    await addtoCart1.addandremovecart('standard_user', 'secret_sauce');
    
})

