import{test} from '@playwright/test';

export default class RegistrationUsingArray
{
    constructor(page)
    {
        this.page=page;
        this.firstname=page.locator("#firstname");
        this.lastname=page.locator("#lastname");
        this.username=page.locator("#userName");
        this.password=page.locator("#password");

    }

async goto()
{
    await this.page.goto("https://demoqa.com/register");
}

async formfillusingarray()
{

 const userfields=[
    {firstname:this.firstname, value:'Chirag'},
    {lastname: this.lastname, value: 'Bhatt'},
    {username: this.username, value: 'ChiragBhatt'},
    {password: this.password, value: 'ChiragBhatt@123'},
 ];
   
 for(const registration of userfields)
{
    await this.page
}



}
}
