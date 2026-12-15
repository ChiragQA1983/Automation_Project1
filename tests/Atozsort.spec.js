import{test,expect}from'@playwright/test';

import Atozsort from '../Pages/Atozsort';

test("AtoZ sorting", async({page})=>{
    const atozsort = new Atozsort(page);
    await atozsort.goto();
    await atozsort.AtoZSort('standard_user', 'secret_sauce');
    await atozsort.ValidateAtoZSorting();
});
