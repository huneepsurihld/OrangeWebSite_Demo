import { PomManager } from "../../Pages/PomManager";
import {test,expect,request} from "@playwright/test";
import {Assertions} from "../../Assertions/Assertions"
import loginData from "../../Dataset/loginDetails.json" assert {type:"json"}
import urlData from "../../Dataset/url.json"

let login
let check

test.beforeEach(async ({page})=>
    {
    const pom=new PomManager(page)
    login=pom.loginObject()
    check=new Assertions(page)
    await login.openLoginPage()
    })

test("@Sanity@Regression Login",async ({page})=>
{   
    await login.doLogin(loginData.username,loginData.password)
    await expect(page).toHaveURL(/dashboard\/index/)   
   
})

test("@Regression HyperLinkTest",async ({context})=>
    {   
        const [newPage]= await Promise.all
        ([
            context.waitForEvent("page"),
            login.linkCheck()
        ])
       await expect(newPage).toHaveURL(/orangehrm\.com/)
          
    })

test("@Regression forgotPasswordTest",async ({page})=>
{
    await login.forgotPassword()
    await expect(page).toHaveURL(/requestPasswordResetCode/)
})    

test("@Sanity pagelinksValidation",async({page,request}, testInfo )=>
{   const pom=new PomManager(page,request);
    const pageLink=pom.PageLinkValidatorObject(testInfo.title)
    await pageLink.validateLinksOnPage(urlData.Loginurl)
})

test("@Sanity pageImageValidation",async ({page,request}, testInfo)=>
{
    const pom=new PomManager(page,request)
    const imageValidator= pom.PageImagecheckerObject(testInfo.title)
    await imageValidator.imageValidator(urlData.Loginurl)
})