import {createLog} from '../Utils/Logger.js'
export class PageLinkValidator
{
    constructor(page,request,testName)
    {
        this.page=page;
        this.request=request;
        this.logger=createLog(testName)
    }

    async validateLinksOnPage(url)
    {
        await this.page.goto(url);
        await this.page.waitForSelector("a")
        
        const hyperlinks= await this.page.locate("a").
            evaluateAll(elements=>elements.map(link=>link.href))
            .filter
            (link=>link
                &&  link.startsWith("http")
                &&  !link.includes("javascript")
                &&  !link.includes("#")
                &&  !link.startsWith("mailto:")
                &&  !link.startsWith("tel:")
            );
        const uniqueHyperLinks=[...new Set(hyperlinks)]   
                    
        for (const hyperlink of uniqueHyperLinks)
        {
            const response=await this.request.get(hyperlink);
            if (response.status()>=400)
            {
             console.log(`Broken link: ${hyperlink} || Status Response: ${response.status()}`);  
             this.logger.error(`Broken link: ${hyperlink} || Status Response: ${response.status()}`)
            }
            else
            {
                console.log(`Valid link: ${hyperlink}`)
                this.logger.info(`Valid link: ${hyperlink}`)
            }
        }
    }
}