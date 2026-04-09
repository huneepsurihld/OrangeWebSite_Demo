import { LoginPage } from "./LoginPage"
import { ForgotPasswordPage } from "./ForgotPasswordPage"
import { WebBasePage } from "./WebBasePage"
import { DashboardPage } from "./DashboardPage"
import { RecruitmentPage } from "./RecruitmentPage"
import { DateSelector } from "../Utils/DateSelector"
import { PageLinkValidator } from "../Utils/PageLinkValidator"
import {PageImageValidator} from "../Utils/PageImageValidator"

export class PomManager 
{
    constructor(page,request,logger)
    {
        this.page=page
        this.request=request
        this.logger=logger
        
    }
   
   
    loginObject()
    {
     return new LoginPage(this.page,this.logger)
    }

    ForgotPasswordObject()
    {
        return new ForgotPasswordPage(this.page,this.logger)
    }

    BasePageObject()
    {
        return new WebBasePage(this.page,this.logger)
    }

    DashboardPageObject()
    {
        return new DashboardPage(this.page,this.logger)
    }

    RecruitmentPageObject()
    {
        return new RecruitmentPage(this.page,this.logger)
    }
    DateSelectorObject()
    {
        return new DateSelector(this.page,this.logger)
    }

    PageLinkValidatorObject(testName)
    {
        return new PageLinkValidator(this.page,this.request,testName)
    }

    PageImagecheckerObject(testName)
    {
        return new PageImageValidator(this.page,this.request,testName)
    }
}