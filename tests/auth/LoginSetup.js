import { expect, test as setup } from "@playwright/test";
import { LoginPage } from "../../Pages/LoginPage";
import { ENV } from "../../config/env.js";
import loginData from "../../Dataset/loginDetails.json" assert { type: "json" };
import fs from "fs";
import path from "path";

setup("authenticate", async ({ page }) => {

    const authDir = path.join(process.cwd(), ".auth");
    const authFile = `${authDir}/${ENV}_admin.json`;

    if (!fs.existsSync(authDir)) {
        fs.mkdirSync(authDir, { recursive: true });
    }

    console.log(`Running auth setup for ENV: ${ENV}`);

    const loginPage = new LoginPage(page);
    await loginPage.doLogin(loginData.username, loginData.password);

    await page.waitForURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.context().storageState({ path: authFile });

    console.log(`Storage saved: ${authFile}`);
});