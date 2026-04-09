
export class DateSelector
{
    async datePickerDrpDwn(dayLocator,monthLocator,yearLocator,day,month,year,datePicker)
    {
        await yearLocator.click()
        await datePicker.locator(`text="${year}"`).click()
        await monthLocator.click()
        await datePicker.locator(`text="${month}"`).click() 
        await dayLocator.locator(`text="${day}"`).first().click()
    }
}