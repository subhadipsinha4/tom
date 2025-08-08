const { test, expect } = require('@playwright/test');

test('Shop flow test', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Get username and password from the page
  //const username = await page.locator('.text-center.text-white h2').textContent();
  const usernameText = 'rahulshettyacademy';
  const passwordText = 'learning';

  // Login
  await page.locator('#username').fill(usernameText);
  await page.locator('#password').fill(passwordText);
  await page.locator('#signInBtn').click();

  // Wait for navigation after login
  await page.waitForURL('**/angularpractice/shop');

  // Click add button for Samsung Note 8
  const products = await page.locator('.card-title');
  const addButtons = await page.locator('.card-footer button');
  
  for (let i = 0; i < await products.count(); i++) {
    const productName = await products.nth(i).textContent();
    if (productName.includes('Samsung Note 8')) {
      await addButtons.nth(i).click();
      break;
    }
  }

  // Click on checkout button
  await page.locator('a.nav-link.btn.btn-primary').click();

  // Click on checkout button again on the next page
  await page.locator('button.btn.btn-success').click();

  // Type delivery location
  await page.locator('#country').fill('Bangalore');
  // Wait for suggestions to be visible
//   await page.waitForSelector('.suggestions', { state: 'visible', timeout: 5000 });
//   await page.waitForTimeout(1000); // Give a small delay for the suggestions to fully load
//   await page.keyboard.press('Tab'); // Use keyboard navigation instead of clicking
//   await page.keyboard.press('Enter');

  // Agree to terms and conditions
  await page.locator('label[for="checkbox2"]').click();

  // Click on Purchase button
  await page.locator('input[value="Purchase"]').click();

  // Verify success message
  const successMessage = await page.locator('.alert-success').textContent();
  expect(successMessage).toContain('Success');
});
