import {test, expect} from '@playwright/test';

import Checkout from '../Pages/Checkout.js';

test('Checkout flow validation', async ({page})=>{

 const checkout =new Checkout(page);

 await checkout.goto();
 await checkout.Checkoutflow('standard_user','secret_sauce');


})
