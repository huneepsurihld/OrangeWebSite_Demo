import { test } from "../../Utils/baseTest";
import { expect } from "@playwright/test";
import { TimePage } from "../../Pages/TimePage";

test.beforeEach(async ({ page, logger }, testInfo) => {
  logger.info(`Navigating to Time Page`);

  await page.goto("time/viewEmployeeTimesheet");

  await expect(page).toHaveURL(/viewEmployeeTimesheet/);
});

test("@Sanity verifyHeader", async ({ page, logger }, testInfo) => {
  logger.info(`Started: ${testInfo.title}`);
  const time = new TimePage(page);
  await time.verifyHeader();
  await expect(page).toHaveURL(/viewEmployeeTimesheet/);

  logger.info(`Completed: ${testInfo.title}`);
});