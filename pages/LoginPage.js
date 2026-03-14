/**
 * LoginPage class containing locators and actions for the login page.
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.welcomeText = page.locator('.welcome_menu').first();
  }

  /**
   * Navigate to the login page.
   */
  async navigate() {
    await this.page.goto('https://adactinhotelapp.com/');
  }

  /**
   * Perform login action.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;
