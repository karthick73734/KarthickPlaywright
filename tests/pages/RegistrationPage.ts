import { Page,expect } from "@playwright/test";
export default class RegistrationPage
{
    readonly page:Page;

    constructor(page:Page)
    {
        this.page=page;
    }
    async navigate()
    {
        await this.page.goto('http://automationexercise.com/')
    }
    async ValidateHomePage()
    {
        await expect(this.page).toHaveTitle('Automation Exercise');
    }
    async EnterUsernamePassword()
    {
        await this.page.locator('[data-qa="signup-name"]').fill("karthick");
        await this.page.locator('[data-qa="signup-email"]').fill("karthick@gmail.com");
    }
    async ClickButton(button: string | RegExp)
    {
        await this.page.getByText(button).click();
    }
    async ClickSubmitButton()
    {
        await this.page.locator('[data-qa="signup-button"]').click();
    }
    async ValidateTextIsVisible(text: string)
    {
        await expect(this.page.getByText(text)).toBeVisible();
    }
    async close()
    {
        await this.page.close();
    }
}