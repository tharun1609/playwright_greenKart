import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import products from '../data/products.json';

/**
 * Data-driven GreenKart product search.
 *
 * The test data is sourced from a committed JSON file (data/products.json) so
 * the suite runs green on a clean clone and in CI with zero setup. The same
 * flow sourced from a real MySQL table lives in test_greenkart_db.spec.ts,
 * which is skipped unless DB_* env vars are provided.
 */
test.describe('GreenKart product search (data-driven from JSON)', () => {
  for (const product of products) {
    test(`search surfaces "${product.name}"`, async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      await home.search(product.name);

      await expect(home.productNames().first()).toContainText(product.name);
    });
  }
});
