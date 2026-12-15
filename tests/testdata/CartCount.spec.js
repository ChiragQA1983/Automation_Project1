import { test, expect } from '@playwright/test';
import CartCount from '../../Pages/CartCount.js';


test('Cart Count Test',async({page})=>{

const cartCount=new CartCount(page);

await cartCount.goto();


await cartCount.CartCount('standard_user','secret_sauce');


})


