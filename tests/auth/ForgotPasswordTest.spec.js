import { PomManager } from "../../Pages/PomManager";
import { test } from "../../Utils/baseTest";
import {expect} from "@playwright/test"
import { Assertions } from "../../Assertions/Assertions";
import { envConfig } from "../../config/env"
import loginData from "../../Dataset/loginDetails.json" assert { type: "json" };
import urlData from "../../Dataset/url.json" assert { type: "json" };

test.beforeEach(async ({ page }) => {
  await page.goto(`${envConfig.baseURL}auth/requestPasswordResetCode`)
  await page.waitForLoadState("networkidle")
});


test("@Regression ForgotPasswordlinkCheck", async ({ context, page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`)

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject()

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    forgotPass.linkCheck(),
  ]);

  await expect(newPage).toHaveURL("https://orangehrm.com/")

  logger.info("Forgot password link validation successful")
});



test("@Regression headerCheck", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`)

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject()
  await forgotPass.verifyHeader();

  logger.info("Header verification successful")
});



test("@Sanity resetPasswordTest", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`)

  const pom = new PomManager(page, logger)
  const forgotPass = pom.ForgotPasswordObject()

  await forgotPass.resetPassword(loginData.username)
  await expect(page).toHaveURL(/sendPasswordReset/)

  await forgotPass.verifyResetSuccess()

  logger.info("Reset password flow successful")
});



test("@Regression cancelButtonTest", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject()
  const assertion = new Assertions(page)

  await forgotPass.cancelButton();
  await assertion.urlAssertion(urlData.Loginurl)

  logger.info("Cancel button navigation verified")
});



test("@Sanity pageLinkValidator", async ({ page, request, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger, request, testInfo.title);
  const linkValidator = pom.PageLinkValidatorObject();

  await linkValidator.validateLinksOnPage(urlData.Loginurl);

  logger.info("Page links validated successfully");
});