import {test as base} from "../Utils/baseTest"
import { RecruitmentPage } from "../Pages/RecruitmentPage"

export const test=base.extend({
    RecruitmentLogin: async ({page,logger},use)=>
    {
       
        const recruit= new RecruitmentPage(page,logger)
        await page.goto("recruitment/viewCandidates")
        await use(recruit)

    }

})