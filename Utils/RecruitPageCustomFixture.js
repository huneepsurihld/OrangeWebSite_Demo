import {test as base} from "@playwright/test"
import { RecruitmentPage } from "../Pages/RecruitmentPage"

export const test=base.extend({
    RecruitmentLogin: async ({page},use)=>
    {
       
        const recruit= new RecruitmentPage(page)
        await page.goto("recruitment/viewCandidates")
        await use(recruit)

    }

})