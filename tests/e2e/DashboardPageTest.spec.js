import { test, expect, request } from "../../Utils/baseTest";
import { PomManager } from "../../Pages/PomManager";
import { createLog } from "../../Utils/Logger";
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
    const pom = new PomManager(page, logger,request, testInfo.title);
    const pageLink = pom.PageLinkValidatorObject();
    await pageLink.validateLinksOnPage(urlData.DashboardURL);
 

});


test("@API Dashboard API Validation", async ({ request,logger }) => {
    logger.info("Calling Dashboard API");
    const response = await request.get("/api/dashboard");
    logger.info(`Status: ${response.status()}`)
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty("data");
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(response.timing().responseEnd).toBeLessThan(2000);

    
});
