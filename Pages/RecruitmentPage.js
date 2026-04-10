import { WebBasePage } from "./WebBasePage";
import {expect} from "@playwright/test"
import CanDetails from "../Dataset/candidateData.json" assert {type:"json"}
import { DateSelector } from "../Utils/DateSelector";

export class RecruitmentPage extends WebBasePage
{
    constructor(page)
    {
        super(page)
        this.candidate=page.getByRole("link",{name:"Candidates"})
        this.vacancies=page.getByRole("link",{name:"Vacancies"})
        this.vacanciesHeader=page.getByRole("heading",{name:"Vacancies"})
        this.addBtn=page.getByRole("button",{name:" Add "})
        this.FName=page.getByPlaceholder("First Name")
        this.LName=page.getByPlaceholder("Last Name")
        this.vacancyDrpDwn=page.locator("//div[@class='oxd-select-text-input']")
        this.Email=page.locator("(//input[@placeholder='Type here'])[1]")
        this.contact=page.locator("(//input[@placeholder='Type here'])[2]")
        this.keywords=page.getByPlaceholder("Enter comma seperated words...")
        this.date=page.locator("//i[@class='oxd-icon bi-calendar oxd-date-input-icon']")
        this.datePicker=page.locator("//ul[@role='menu']")
        this.year=page.locator("//div[@class='oxd-calendar-selector-year-selected']")
        this.month=page.locator("//div[@class='oxd-calendar-selector-month-selected']")
        this.dateGrid=page.locator("//div[@class='oxd-calendar-dates-grid']")
        this.todayBtn=page.locator("//div[@class='oxd-date-input-link --today']")
        this.notes=page.locator("//textarea[@placeholder='Type here']")
        this.consentChkBx=page.locator("//i[@class='oxd-icon bi-check oxd-checkbox-input-icon']")
        this.saveBtn=page.getByRole("button",{name:" Save "})
        this.browseBtn=page.locator("input[type='file']")
        this.canName=page.locator("(//p[@class='oxd-text oxd-text--p'])[1]")
        this.tableGrid=page.locator("//div[@role='table']")
        this.tableColumn=this.page.locator("//div[@class='oxd-table-header-cell oxd-padding-cell oxd-table-th']")
        this.tableRow=page.locator("//div[@class='oxd-table-row oxd-table-row--with-border']")
        this.tablePages=this.page.locator("//ul[@class='oxd-pagination__ul']")
        this.jobTitleDrp=page.locator("//div[@class='oxd-table-filter']//div[1]//div[1]//div[1]//div[1]//div[2]//div[1]//div[1]//div[2]")
        this.vacancyDrpSearch=page.locator("(//div[@class='oxd-select-text-input'][normalize-space()='-- Select --'])[1]")
        this.statusDrp=page.getByText('-- Select --').nth(1)
        this.searchName=page.getByPlaceholder("Type for hints...")
        this.searchFromData=page.locator("(//i[@class='oxd-icon bi-calendar oxd-date-input-icon'])[1]")
        this.searchBtn=page.getByRole("button",{name:" Search "})

        
    }

    async clickVacancies()
    {
        await this.vacancies.click()
    }
    async verifyVacanciesHeader()
    {
        await expect(this.vacancies).toBeVisible()
        await this.clickVacancies()
        await expect(this.vacanciesHeader).toBeVisible()
    }

    async addCandidate()
    {
        await Promise.all
        ([
            this.page.waitForURL(/addCandidate/),
            this.addBtn.click(),
            // await expect(this.page).toHaveURL(/addCandidate/)
        ])
        await this.FName.fill(CanDetails.FName)
        await this.LName.fill(CanDetails.LName)
        await this.vacancyDrpDwn.click()
        await this.page.getByRole("option",{name:CanDetails.Vacancy}).click()
        await this.Email.fill(CanDetails.Email)
        await this.contact.fill(CanDetails.Contactnumber)
        await this.keywords.fill(CanDetails.Keywords)
        await this.consentChkBx.click()
        await this.browseBtn.setInputFiles(CanDetails.CVLocation)
        await this.pickDate()
        await Promise.all
        ([this.page.waitForURL(/addCandidate\/\d+/),
         this.saveBtn.click()
        ])
        await expect(this.canName).toHaveText(`${CanDetails.FName} ${CanDetails.LName}`)
        await expect(this.page).toHaveURL(/addCandidate\/\d+/);
      
    }

    async pickDate()
    {
        const dateClass=new DateSelector()
        await this.date.click()
        await this.todayBtn.click()
       // await dateClass.datePickerDrpDwn(this.dateGrid,this.month,this.year,CanDetails.Day,CanDetails.Month,CanDetails.Year,this.datePicker)
    }

      async pickDate(dateLocator=this.date)
    {
        const dateClass=new DateSelector()
        await dateLocator.click()
        await this.todayBtn.click()
       // await dateClass.datePickerDrpDwn(this.dateGrid,this.month,this.year,CanDetails.Day,CanDetails.Month,CanDetails.Year,this.datePicker)

    }

    async candidateTableContent()
    {
        await this.tableColumn.first().waitFor({state:"visible"}) 
        const columnCount=await this.tableColumn.count()
        const rowCount = await this.tableRow.count()
        console.log(columnCount)
        const headers = await this.tableColumn.allTextContents();
        await expect(this.tableColumn.filter({ hasText: "Candidate" })).toBeVisible();
        await expect(this.tableColumn.filter({ hasText: "Vacancy" })).toBeVisible();
    }

    async searchCandidate()
    {
        await this.jobTitleDrp.click()
        await this.page.getByRole("option",{name:CanDetails.JobTitle}).click()
        await this.vacancyDrpSearch.click()
        await this.page.getByRole("option",{name:CanDetails.Vacancy}).click()
        await this.statusDrp.click()
        await this.page.getByRole("option",{name:CanDetails.Status}).click()
        await this.searchName.type(CanDetails.FName)
        await this.page.getByRole("option",{name:CanDetails.FName}).first().click()
        await this.pickDate(this.searchFromData)
        await this.searchBtn.click()
        await expect(this.tableRow.first()).toBeVisible();
    
        await expect(this.tableRow.first()).toBeVisible();   
        const searchRow=this.tableRow.nth(1)
        const searchCell=searchRow.getByRole("cell").nth(2)
        await expect(searchCell).toHaveText(`${CanDetails.FName} ${CanDetails.LName}`)
               
    }
}