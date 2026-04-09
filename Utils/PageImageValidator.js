import { createLog } from  "../Utils/Logger.js"
export class PageImageValidator
{
    constructor(page, request,testName)
    {
        this.page=page;
        this.request=request;
        this.logger=createLog(testName);
    }

    async imageValidator(url)
    {
        
        await this.page.goto(url)
        await this.page.waitForSelector("img")
        const allImages=await this.page.locator("img")
        .evaluateAll(images=>images.map(img=>img.src)
        .filter(src=>src
            &&
            !src.startsWith("data")))
        for(const image of allImages)
        {
            const response=await this.request.get(image);
            if (response.status()!=200)
            {
                console.log(`Image not found for ${image}`)
                this.logger.error(`BrokenImage: ${image} || status: ${response.status()}`)
                
               // await logging.errlogging(url,response.status())
            }
            else 
            {
                console.log(`Working images links: ${image}`)
                this.logger.info(`Working Image links: ${image}`)

            }
        }
    }

}