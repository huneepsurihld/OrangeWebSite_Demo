import { test } from "../../Utils/RecruitPageCustomFixture";
import { expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("dashboard/index");
    await page.waitForLoadState("domcontentloaded");
});

test("@Regression verifyVacanciesGrid", async ({ RecruitmentLogin, page, logger }, testInfo) => {
    logger.info(`Started: ${testInfo.title}`);

        await Promise.all([
        RecruitmentLogin.clickVacancies(),
        page.waitForURL(/viewJobVacancy/)
    ]);

    await expect(page).toHaveURL(/viewJobVacancy/);
    await expect(page.getByRole("heading", { name: "Vacancies" })).toBeVisible();
});

test("@Regression addCandidate", async ({ RecruitmentLogin, logger }, testInfo) => {
    logger.info(`Started: ${testInfo.title}`);
    await RecruitmentLogin.addCandidate();
});

test("@Regression tableTest", async ({ RecruitmentLogin, logger }, testInfo) => {
    logger.info(`Started: ${testInfo.title}`);
    await RecruitmentLogin.candidateTableContent();
});

test("@Regression searchCandidateTest", async ({ RecruitmentLogin, logger }, testInfo) => {
    logger.info(`Started: ${testInfo.title}`);
    await RecruitmentLogin.searchCandidate();
});