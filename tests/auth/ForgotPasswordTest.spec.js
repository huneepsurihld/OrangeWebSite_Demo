import { PomManager } from "../../Pages/PomManager";
import { test, expect } from "../../Utils/baseTest";
import { Assertions } from "../../Assertions/Assertions";
import loginData from "../../Dataset/loginDetails.json" assert { type: "json" };
import urlData from "../../Dataset/url.json" assert { type: "json" };

test.beforeEach(async ({ page }) => {
  await page.goto("web/index.php/auth/requestPasswordResetCode");
  await page.waitForLoadState("domcontentloaded");
});


test("@Regression ForgotPasswordlinkCheck", async ({ context, page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject();

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    forgotPass.linkCheck(),
  ]);

  await expect(newPage).toHaveURL(/www.orangehrm\.com/);

  logger.info("Forgot password link validation successful");
});



test("@Regression headerCheck", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject();

  await forgotPass.verifyHeader();

  logger.info("Header verification successful");
});



test("@Sanity resetPasswordTest", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject();

  await forgotPass.resetPassword(loginData.username);
  await expect(page).toHaveURL(/sendPasswordReset/);

  await forgotPass.verifyResetSuccess();

  logger.info("Reset password flow successful");
});



test("@Regression cancelButtonTest", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger);
  const forgotPass = pom.ForgotPasswordObject();
  const assertion = new Assertions(page);

  await forgotPass.cancelButton();
  await assertion.urlAssertion(urlData.url);

  logger.info("Cancel button navigation verified");
});



test.only("@Sanity pageLinkValidator", async ({ page, request, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);

  const pom = new PomManager(page, logger, request, testInfo.title);
  const linkValidator = pom.PageLinkValidatorObject();

  await linkValidator.validateLinksOnPage(urlData.Loginurl);

  logger.info("Page links validated successfully");
});