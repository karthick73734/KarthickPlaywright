import { test, expect } from '@playwright/test';
//testcase1
test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('karthick');
  await page.getByRole('textbox', { name: 'Name' }).press('Tab');
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
  await page.getByRole('button', { name: 'Signup' }).click();
  await page.getByRole('radio', { name: 'Mr.' }).check();
  await page.getByRole('textbox', { name: 'Password *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('Adhya@73');
  await page.getByRole('textbox', { name: 'Password *' }).press('Tab');
  await page.locator('#days').selectOption('3');
  await page.locator('#months').selectOption('4');
  await page.locator('#years').selectOption('2017');
  await page.getByText('Title Mr. Mrs. Name * Email').click();
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('checkbox', { name: 'Receive special offers from' }).check();
  await page.getByRole('textbox', { name: 'First name *' }).click();
  await page.getByRole('textbox', { name: 'First name *' }).fill('karthick');
  await page.getByRole('textbox', { name: 'Last name *' }).click();
  await page.getByRole('textbox', { name: 'Last name *' }).fill('k');
  await page.getByRole('textbox', { name: 'Last name *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Company', exact: true }).fill('CG');
  await page.getByRole('textbox', { name: 'Company', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('88');
  await page.getByRole('textbox', { name: 'Address 2' }).click();
  await page.getByRole('textbox', { name: 'Address 2' }).fill('st');
  await page.getByRole('textbox', { name: 'State *' }).click();
  await page.getByRole('textbox', { name: 'State *' }).fill('TamilNadu');
  await page.getByRole('textbox', { name: 'State *' }).press('Tab');
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('tiruppur');
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).press('Tab');
  await page.locator('#zipcode').fill('641678');
  await page.locator('#zipcode').press('Tab');
  await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('888888888888');
  await page.getByRole('button', { name: 'Create Account' }).click();
  await page.getByRole('heading', { name: 'Account Created!' }).click();
  await page.getByText('Account Created!').click({
    button: 'right'
  });
  await page.getByText('Account Created!').click();
  await page.getByRole('link', { name: 'Continue' }).click();
  await page.getByText('Logged in as karthick').click({
    button: 'right'
  });
  
});

 //Test Case 2: Login User with correct email and password

test('test2', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@73');
  await page.getByRole('button', { name: 'Login' }).click();
});

//Test Case 3: Login User with incorrect email and password
test('test3', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthick@gmail.com');
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@74');
  await page.getByRole('button', { name: 'Login' }).click();
   
  });

  //Test Case 4: Logout User

test('test4', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@73');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: ' Logout' }).click();
});

//Test Case 5: Register User with existing email
 

test('test5', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('karthick');
  await page.getByRole('textbox', { name: 'Name' }).press('Tab');
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
  await page.getByRole('button', { name: 'Signup' }).click();
});

//Test Case 6: Contact Us Form
 

test('test6', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@73');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('karthick')).toBeEnabled;
  await page.getByRole('link', { name: ' Logout' }).click();
  
});
//Test Case 7: Verify Test Cases Page
test('test7', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Signup / Login' }).click();
    await page.goto('https://automationexercise.com/login');
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@73');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: ' Test Cases' }).click();
    await page.goto('https://automationexercise.com/test_cases');
  });

  
  //Test Case 8: Verify All Products and product detail page
test('test8', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Signup / Login' }).click();
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('karthickk@gmail.com');
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('Adhya@73');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: ' Products' }).click();
    await page.locator('.product-overlay').first().click();
    await page.locator('.nav.nav-pills.nav-justified > li > a').first().click();
  });

//Test Case 9: Search Product
test('test9', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Products' }).click();
    await page.getByRole('textbox', { name: 'Search Product' }).click();
    await page.getByRole('textbox', { name: 'Search Product' }).fill('Blue Top');
    await page.getByRole('button', { name: '' }).click();
  });
 
  //Test Case 10: Verify Subscription in home page

  test('test10', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('textbox', { name: 'Your email address' }).click();
    await page.getByRole('textbox', { name: 'Your email address' }).fill('karthickk@gmail.com');
    await page.getByRole('button', { name: '' }).click();
  });

  //Test Case 11: Verify Subscription in Cart page

  test('test11', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Cart' }).click();
    await page.getByRole('textbox', { name: 'Your email address' }).click();
    await page.getByRole('textbox', { name: 'Your email address' }).fill('karthickk@gmail.com');
    await page.getByRole('button', { name: '' }).click();
    await page.getByRole('link', { name: ' Test Cases' }).click();
  });
//Test Case 12: Add Products in Cart

  test('test12', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Products' }).click();
    await page.locator('.btn.btn-default.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('link', { name: ' Cart' }).click();
  });


  //Test Case 13: Verify Product quantity in Cart
  test('test13', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Products' }).click();
    await page.locator('.nav.nav-pills.nav-justified > li > a').first().click();
    await page.locator('#quantity').dblclick();
    await page.locator('#quantity').click();
    await page.locator('#quantity').click();
    await page.locator('#quantity').fill('4');
    await page.getByRole('button', { name: ' Add to cart' }).click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('link', { name: ' Cart' }).click();
  });

  //Test Case 15: Place Order: Register before Checkout

  test('test15', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await page.getByRole('link', { name: ' Signup / Login' }).click();
    await page.getByRole('textbox', { name: 'Name' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill('karthi');
    await page.getByRole('textbox', { name: 'Name' }).press('Tab');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('Karthi@');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').press('ArrowLeft');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('Karthi33@');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').press('ArrowRight');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').press('ArrowRight');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('Karthi33@gmail.com');
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').press('Tab');
    await page.getByRole('button', { name: 'Signup' }).click();
    await page.locator('#uniform-id_gender1').click();
    await page.getByRole('textbox', { name: 'Password *' }).click();
    await page.getByRole('textbox', { name: 'Password *' }).fill('Adhyak@73');
    await page.getByRole('textbox', { name: 'Password *' }).press('Tab');
    await page.locator('#days').selectOption('15');
    await page.locator('#months').selectOption('10');
    await page.locator('#years').selectOption('2003');
    await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
    await page.getByRole('checkbox', { name: 'Receive special offers from' }).check();
    await page.getByRole('textbox', { name: 'First name *' }).click();
    await page.getByRole('textbox', { name: 'First name *' }).fill('kkkk');
    await page.getByRole('textbox', { name: 'First name *' }).press('Tab');
    await page.getByRole('textbox', { name: 'Last name *' }).fill('kkk');
    await page.getByRole('textbox', { name: 'Last name *' }).press('Tab');
    await page.getByRole('textbox', { name: 'Company', exact: true }).fill('kkk');
    await page.getByRole('textbox', { name: 'Company', exact: true }).press('Tab');
    await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).click();
    await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('kkkk');
    await page.getByRole('textbox', { name: 'Address 2' }).click();
    await page.getByRole('textbox', { name: 'Address 2' }).fill('kkkk');
    await page.getByRole('textbox', { name: 'State *' }).click();
    await page.getByRole('textbox', { name: 'State *' }).fill('tamilnadu');
    await page.getByRole('textbox', { name: 'State *' }).press('Tab');
    await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('uuuuuu');
    await page.getByRole('textbox', { name: 'City * Zipcode *' }).press('Tab');
    await page.locator('#zipcode').fill('987098');
    await page.locator('#zipcode').press('Tab');
    await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('8889907770');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await page.getByRole('link', { name: 'Continue' }).click();
    await page.locator('.overlay-content > .btn').first().click();
    await page.getByRole('link', { name: ' Cart' }).click();
    await page.getByRole('link', { name: ' Products' }).click();
    await page.locator('.overlay-content > .btn').first().click();
    await page.getByRole('link', { name: 'View Cart' }).click();
    await page.getByText('Proceed To Checkout').click();
    await page.getByRole('link', { name: 'Place Order' }).click();
    await page.locator('input[name="name_on_card"]').click();
    await page.locator('input[name="name_on_card"]').fill('kkkkk');
    await page.locator('input[name="name_on_card"]').press('Tab');
    await page.locator('input[name="card_number"]').fill('546763636363666');
    await page.locator('input[name="card_number"]').press('Tab');
    await page.getByRole('textbox', { name: 'ex.' }).fill('876');
    await page.getByRole('textbox', { name: 'ex.' }).press('Tab');
    await page.getByRole('textbox', { name: 'MM' }).fill('12');
    await page.getByRole('textbox', { name: 'MM' }).press('Tab');
    await page.getByRole('textbox', { name: 'YYYY' }).fill('1997');
    await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
    await page.getByRole('link', { name: ' Delete Account' }).click();
    await page.getByRole('link', { name: 'Continue' }).click();
  });

  //Test Case 16: Place Order: Login before Checkout

  