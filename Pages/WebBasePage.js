import data from "../Dataset/url.json" assert {type:"json"}
export class WebBasePage
{
    constructor(page)
    {
        this.page=page
        
    }

   async openWebsite()
    {
       await this.page.goto(data.url)
    }

     loginObject()
        {
         return new LoginPage(this.page)
        }

}