import{Given,Then,When} from "@cucumber/cucumber";
import { Browser,Page,chromium } from 'playwright';
import RegistrationPage from "../pages/RegistrationPage";

let browser:Browser;
let page:Page;
let registrationPage:RegistrationPage;

Given('the user hits the url',{ timeout: 20000 }, async () => {
    browser = await chromium.launch({headless:false});
    page = await browser.newPage();  
    registrationPage = new RegistrationPage(page);
    await registrationPage.navigate();
    });

When('closes the browser',async()=>{
    await registrationPage.close();
   });

When('the user clicks on {string} button',{timeout:20000},async(buttonName)=>
{
    await registrationPage.ClickButton(buttonName);
})
When('the user enters the username and password',{timeout:20000},async()=>
{
    await registrationPage.EnterUsernamePassword();
});

When('the user clicks on Signup button',{timeout:20000},async()=>
    {
        await registrationPage.ClickSubmitButton();
    });

Then('the home page is displayed',{timeout: 20000},async()=>{
    await registrationPage.ValidateHomePage();

   });
Then('the user verifies the text {string} is visible',{timeout:20000},async(textName)=>{
    await registrationPage.ValidateTextIsVisible(textName);
});