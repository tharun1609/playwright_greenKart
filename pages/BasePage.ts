import { Page } from '@playwright/test';

/**
 * Shared base for all page objects. Holds the Playwright `page` handle and the
 * couple of helpers every page needs. Page-specific locators live on the
 * subclasses as `Locator` fields, not as raw selector strings.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }
}
