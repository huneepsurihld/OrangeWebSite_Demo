import { WebBasePage } from "./WebBasePage";
import { expect } from "@playwright/test";

export class DashboardPage extends WebBasePage {
    constructor(page,logger) {
        super(page);
        this.logger=logger
        this.header = page.getByRole("heading", { name: "Dashboard" });
        this.recruit = page.getByRole("link", { name: "Recruitment" });
        this.recruitHeader = page.getByRole("heading", { name: "Recruitment" });
    }

    async verifyDashboardheader() {
       // await this.page.waitForLoadState("networkidle")
        await expect(this.header).toBeVisible();
        await expect(this.header).toHaveText("Dashboard");
    }

    async verifyRecruitmentNavigation() {
        await Promise.all([
            this.page.waitForNavigation(),
            this.recruit.click()
        ]);

        await expect(this.recruitHeader).toBeVisible();
        await expect(this.page).toHaveURL(/recruitment/i); 
    }
}