import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * GreenKart home / product-listing page.
 * App under test: https://rahulshettyacademy.com/seleniumPractise/
 *
 * The product grid filters live as you type in the search box, so `search()`
 * waits for the grid to settle rather than clicking a submit button.
 */
export class HomePage extends BasePage {
  private static readonly URL = 'https://rahulshettyacademy.com/seleniumPractise/#/';

  private readonly searchBox: Locator;
  private readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.locator('input.search-keyword');
    this.productCards = page.locator('.product');
  }

  async open(): Promise<void> {
    await this.goto(HomePage.URL);
    await this.searchBox.waitFor({ state: 'visible' });
  }

  /** Type a term and wait for the live-filtered grid to settle. */
  async search(term: string): Promise<void> {
    await this.searchBox.fill(term);
    await this.productCards.first().waitFor({ state: 'visible' });
  }

  /** Product-name headings for the currently-visible cards. */
  productNames(): Locator {
    return this.productCards.locator('h4.product-name');
  }

  async visibleProductCount(): Promise<number> {
    return this.productCards.count();
  }
}
