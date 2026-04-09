import { WebBasePage } from "./WebBasePage"; 
//const loginData= JSON.parse(JSON.stringify(require("../Utils/loginDetails.json")))

export class LoginPage extends WebBasePage
{
    constructor(page)
    {
        super(page);
        this.user= page.getByPlaceholder("Username")
        this.pwd=page.getByPlaceholder("Password")
        this.loginButton=page.getByRole("button",{name:"Login"})
        this.forgotLink=page.getByText("Forgot your password?")
        this.hyperlink=page.getByRole("link",{name:"OrangeHRM, Inc"})

    }
 async openLoginPage()
 {
  await this.page.goto("auth/login")
  await this.page.waitForLoadState("domcontentloaded")
 }
    async doLogin(username,password)
 {
   await this.openLoginPage()
   await this.user.fill(username)
   await this.pwd.fill(password)
   await Promise.all
    ([
     this.page.waitForURL(/dashboard/), 
     this.loginButton.click()
    ])
 }
 async linkCheck()
 {
  await this.hyperlink.click()
 }

 async forgotPassword()
 {
  await this.openLoginPage();
  await Promise.all
  ([
    this.page.waitForURL(/requestPasswordResetCode/),
    this.forgotLink.click()
  ])
 }

 async verifyLoginPageLoaded()
 {
  await expect(this.loginButton).toBeVisible();
 }

}