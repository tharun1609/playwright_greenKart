import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * SauceDemo login page (https://www.saucedemo.com/).
 * Used via the custom `LP` fixture in tests/myfixture.ts.
 */
export class LoginPage extends BasePage {
  private static readonly URL = 'https://www.saucedemo.com/';

  private readonly username: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.locator('#login-button');
  }

  async navigate(): Promise<void> {
    await this.goto(LoginPage.URL);
  }

  async Login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
