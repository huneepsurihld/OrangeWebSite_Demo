import { PomManager } from "../../Pages/PomManager";
import {test,expect} from "@playwright/test"
import { Assertions } from "../../Assertions/Assertions";
import loginData from  "../../Dataset/loginDetails.json" assert {type:"json"};
import urlData from "../../Dataset/url.json" assert {type:"json"}
//const loginData=JSON.parse(JSON.stringify("../Utils/loginDetails.json"))

let forgotPass
let assertion

test.beforeEach(async ({page})=>
{
    const pom=new PomManager(page)
    assertion=new Assertions(page)      
    forgotPass=pom.ForgotPasswordObject()
    await forgotPass.openForgortPasswordPage()
    await page.waitForLoadState("domcontentloaded")   
   
})

test("@Regression ForgotPasswordlinkCheck",async ({context})=>
{   
    const [newPage]=await Promise.all([
    context.waitForEvent("page"),
    forgotPass.linkCheck()
   ])

   await expect(newPage).toHaveURL(/www.orangehrm\.com/)
})

test("@Regression headerCheck",async({page})=>
{
   await forgotPass.verifyHeader()    
})

test("@Sanity resetPasswordTest",async({page})=>
{
    
    await forgotPass.resetPassword(loginData.username)
    //await page.waitForURL("/sendPasswordReset/")
    //await page.waitForLoadState("networkidle")
    await expect(page).toHaveURL(/sendPasswordReset/)
    await forgotPass.verifyResetSuccess();
}

)

test("@Regression cancelButtonTest",async({page})=>
{
    await forgotPass.cancelButton()
    
    await assertion.urlAssertion(urlData.url)
})

test.only("@Sanity pageLinkValidator",async({page,request},testname)=>
{
    const pom= new PomManager(page,request)
    const linkValidator=pom.PageLinkValidatorObject(testname.title)
    await linkValidator.validateLinksOnPage(urlData.Loginurl)
    
})
