import { test } from "../../Utils/baseTest";
import {expect} from "@playwright/test"
import { PomManager } from "../../Pages/PomManager";
import loginData from "../../Dataset/loginDetails.json" assert { type: "json" };
import urlData from "../../Dataset/url.json" assert { type: "json" };

test.beforeEach(async ({ page }) => {
  await page.goto("web/index.php/auth/login");
  await page.waitForLoadState("domcontentloaded");
});


test("@Sanity @Regression Login", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const login = pom.loginObject();

  await login.doLogin(loginData.username, loginData.password);
  await expect(page).toHaveURL(/dashboard\/index/);

  logger.info("Login successful");
});


test("@Regression HyperLinkTest", async ({ context, page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const login = pom.loginObject();
  await login.openLoginPage()
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    login.linkCheck(),
  ]);

  await expect(newPage).toHaveURL(/orangehrm\.com/);

  logger.info("Hyperlink validation successful");
});


test("@Regression forgotPasswordTest", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const login = pom.loginObject();

  await login.forgotPassword();
  await expect(page).toHaveURL(/requestPasswordResetCode/);

  logger.info("Forgot password navigation successful");
});


test("@Sanity pagelinksValidation", async ({ page, request, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger, request, testInfo.title);
  const pageLink = pom.PageLinkValidatorObject();

  await pageLink.validateLinksOnPage(urlData.Loginurl);

  logger.info("Page links validated");
});


test("@Sanity pageImageValidation", async ({ page, request, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger, request, testInfo.title);
  const imageValidator = pom.PageImagecheckerObject();
  imageValidator.request=request

  await imageValidator.imageValidator(urlData.Loginurl);

  logger.info("Image validation completed");
});