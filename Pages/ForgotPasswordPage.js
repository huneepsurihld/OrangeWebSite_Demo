import { WebBasePage } from "./WebBasePage";
import { expect } from "@playwright/test";
import loginData from "../Dataset/loginDetails.json" assert { type: "json" };

export class ForgotPasswordPage extends WebBasePage {
    constructor(page) {
        super(page);

        this.username = page.getByPlaceholder("Username");
        this.resetButton = page.getByRole("button", { name: "Reset Password" });
        this.link = page.getByRole("link", { name: "OrangeHRM, Inc" });
        this.cancelBtn = page.getByRole("button", { name: "Cancel" });
        this.header = page.getByRole("heading", { name: "Reset Password" });
        this.resetPassLinkHeader = page.getByRole("heading", {
            name: "Reset Password link sent successfully"
        });
    }

    async openForgortPasswordPage() {
        await this.page.goto("auth/requestPasswordResetCode");
    }

    async linkCheck() {
        await this.link.click();
    }

    async resetPassword(username) {
        await this.username.fill(username);   
        await Promise.all([
            this.page.waitForNavigation(),
            this.resetButton.click()
        ]);
    }

    async verifyHeader() {
        await expect(this.header).toBeVisible();
        await expect(this.header).toHaveText("Reset Password");
    }

    async verifyResetSuccess() {
        await expect(this.resetPassLinkHeader).toBeVisible();
        await expect(this.resetPassLinkHeader)
            .toHaveText("Reset Password link sent successfully");
    }

    async cancelButton() {
        await Promise.all([
            this.page.waitForURL(loginData.url),
            this.cancelBtn.click()
        ]);
    }
}