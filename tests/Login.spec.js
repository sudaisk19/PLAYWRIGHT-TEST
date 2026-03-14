// @ts-check
import { test, expect } from '@playwright/test';
import loginData from '../test-data/loginData.json';
import LoginPage from '../pages/LoginPage';

// Data Driven Testing (Multiple Users Loop) using Page Object Model
loginData.validUsers.forEach((data) => {
  test(`Data Driven Login Test for ${data.username}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to the adactin login page
    await loginPage.navigate();

    // Fill in the username and password fields using data from JSON via POM methods
    await loginPage.login(data.username, data.password);

    // Validate that login was successful
    await expect(page).toHaveURL(/.*SearchHotel.php/);
    await expect(loginPage.welcomeText).toContainText(data.expectedMessage);
  });
});

// // Single User Login Implementation (Hardcoded or First User) - Commented out as requested previously
// test('Single User Login Test', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   await loginPage.navigate();
//   
//   const user = loginData.validUsers[0];
//   await loginPage.login(user.username, user.password);
//
//   await expect(page).toHaveURL(/.*SearchHotel.php/);
//   await expect(loginPage.welcomeText).toContainText('Welcome to Adactin Group of Hotels');
// });
