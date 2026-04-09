import { WebBasePage } from "./WebBasePage";
import {expect} from "@playwright/test"

export class TimePage extends WebBasePage
{
    constructor(page)
    {
        super(page)
        this.header=page.locator("//h6[text()='Time']")
    }

    async verifyHeader()
    {
        await expect(this.header).toBeVisible()
        await expect(this.header).toHaveText("Time");
    }


}