
export class PageLinkValidator
{
    constructor(page,request,logger)
    {
        this.page=page;
        this.request=request;
        this.logger=logger
    }

   
    async validateLinksOnPage(url) {
    await this.page.goto(url);
    const hyperlinks = await this.page.locator("a").evaluateAll(elements =>
        elements.map(link => link.href).filter(link =>
            link &&
            link.startsWith("http") &&
            !link.includes("javascript") &&
            !link.includes("#") &&
            !link.startsWith("mailto:") &&
            !link.startsWith("tel:")
        )
    );

    const uniqueHyperLinks = [...new Set(hyperlinks)];
   
    await Promise.all(
        uniqueHyperLinks.map(async (hyperlink) => {
            try {
                const response = await this.request.get(hyperlink, { timeout: 5000 });

                if (response.status() >= 400) {
                    this.logger.error(`Broken link: ${hyperlink} || ${response.status()}`);
                } else {
                    this.logger.info(`Valid link: ${hyperlink}`);
                }
            } catch (err) {
                this.logger.error(`Failed link: ${hyperlink} || ${err.message}`);
            }
        })
    );
}
}