import { test} from "../../Utils/baseTest";
import {expect} from "@playwright/test"
import { PomManager } from "../../Pages/PomManager";
import urlData from "../../Dataset/url.json" assert { type: "json" };


test.beforeEach(async ({ page }) => {
    
    await page.goto("dashboard/index");
    await page.waitForLoadState("domcontentloaded");
})


test("@Sanity headerTest", async ({ page,logger, request },testInfo) => 
{   logger.info(`Started: ${testInfo.title}`)
    const pom = new PomManager(page,logger, request);
    const dashboard = pom.DashboardPageObject();
    await dashboard.verifyDashboardheader();
    
   
});

test("@Regression recruitPageNavigationTest", async ({ page,logger, request },testInfo) => 
{   
    logger.info(`Started: ${testInfo.title}`)
    const pom = new PomManager(page,logger, request);
    const dashboard = pom.DashboardPageObject();
    await dashboard.verifyRecruitmentNavigation();
    await expect(page).toHaveURL(/recruitment/i); 
});

test("@Sanity pagelinksValidation", async ({ page, logger,request }, testInfo) => 
{   logger.info(`Started: ${testInfo.title}`)
    test.setTimeout(30000)
    const pom = new PomManager(page, logger,request, testInfo.title);
    const pageLink = pom.PageLinkValidatorObject();
    await pageLink.validateLinksOnPage(urlData.DashboardURL);
 

});

//********************Sample API Test case: Commented as Do not have correct API************************
// test("@API Dashboard API Validation", async ({ request,logger }) => {
//     logger.info("Calling Dashboard API");
//    const apiContext = await request.newContext({
//         baseURL: envConfig.apiURL})
//     const response = await apiContext.get("/v2/dashboard/employees/action-summary");
//     logger.info(`Status: ${response.status()}`)
//     expect(response.status()).toBe(200);
//     const body = await response.json();
//     expect(body).toHaveProperty("data");
//     expect(Array.isArray(body.data)).toBeTruthy();
//     expect(response.timing().responseEnd).toBeLessThan(2000);

    
// })
