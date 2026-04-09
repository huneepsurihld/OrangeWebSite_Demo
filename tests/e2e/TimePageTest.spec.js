import {test,expect} from "@playwright/test"
import { TimePage } from "../../Pages/TimePage"

test.beforeEach (async ({page})=>
{
    await page.goto("time/viewEmployeeTimesheet")
    await page.waitForLoadState("domcontentloaded")
}
)
test("@Sanity verifyHeader",async ({page})=>
{
    const time=new TimePage(page)
    await time.verifyHeader()
    await expect(page).toHaveURL(/viewEmployeeTimesheet/)
})