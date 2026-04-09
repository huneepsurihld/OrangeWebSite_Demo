import{test,expect} from "@playwright/test"
export class Assertions
{
    constructor(page)
    {
        this.page=page
    }
     
   async urlAssertion(url)
    {
       await expect(this.page).toHaveURL(url)
    }

    
}