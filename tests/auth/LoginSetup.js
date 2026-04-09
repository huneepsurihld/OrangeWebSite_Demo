import {expect,test as setup} from "@playwright/test"
import { LoginPage } from "../../Pages/LoginPage"
import loginData from "../../Dataset/loginDetails.json" assert {type:"json"}

setup("authenticate",async ({page})=>
{
    const loginPage=new LoginPage(page)
    await loginPage.doLogin(loginData.username,loginData.password)
    await page.waitForURL(/dashboard/)
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // await page.waitForNavigation()
    //await expect(page).toHaveURL(/dashboard/);
    await page.context().storageState({path:".auth/admin.json"})

})