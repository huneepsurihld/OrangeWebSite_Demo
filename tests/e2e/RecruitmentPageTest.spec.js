import { createLog } from "../../Utils/Logger";
import {test} from "../../Utils/RecruitPageCustomFixture"

let logger;

test.beforeEach(async({},testInfo)=>
{
    logger = await createLog(testInfo.title)
    logger.info(`Test started: ${testInfo.title}`)
})

test.afterEach(async({page},testInfo)=>{
    if(testInfo.status==="failed")
    {
        logger.error(`Test Failed: ${testInfo.title}`)
        if(testInfo.error)
        {   
            logger.error(`Test Error: ${testInfo.error.message}`)
            logger.error(`Test Stack: ${testInfo.error.stack}`)
        }

        const screenshot=await page.screenshot()
        await testInfo.attach("Failure attachment",
            {
                body: screenshot,
                contentType:"image/png"
            }
        )

    }
})

test("@Regression verifyVacanciesGrid",async({RecruitmentLogin,page})=>
{
    await Promise.all
    ([
        RecruitmentLogin.clickVacancies(),
        page.waitForURL(/viewJobVacancy/)
            
    ])
    await expect(page).toHaveURL(/viewJobVacancy/);
    await expect(page.getByRole("heading", { name: "Vacancies" })).toBeVisible()
    
})

test("@Regression addCandidate",async({RecruitmentLogin})=>
{
    await RecruitmentLogin.addCandidate()
})

test("@Regression tableTest",async ({RecruitmentLogin})=>
{
    await RecruitmentLogin.candidateTableContent()

})

test("@Regression searchCandidateTest",async({RecruitmentLogin})=>
{
    await RecruitmentLogin.searchCandidate()
})