import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

/**
 * Same GreenKart search flow as test_greenkart.spec.ts, but the test data is
 * pulled from a real MySQL table (ProductsToTest) instead of a JSON file.
 *
 * This proves the framework can drive UI tests from a live SQL source without
 * making the default suite depend on a database: it is SKIPPED unless the DB_*
 * env vars are set, so clean clones and CI stay green. See db/schema.sql to
 * create the table and .env.example for the variables. Credentials are read
 * from the environment only — never hardcoded.
 */
const dbConfigured = Boolean(process.env.DB_HOST && process.env.DB_NAME);

test.describe('GreenKart product search (data-driven from MySQL)', () => {
  test.skip(
    !dbConfigured,
    'Set DB_HOST / DB_USER / DB_PASSWORD / DB_NAME (see .env.example) to run the MySQL-backed suite.',
  );

  test('searches every active product fetched from the DB', async ({ page }) => {
    // Imported lazily so mysql2 is only loaded when the suite actually runs.
    const mysql = await import('mysql2/promise');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const [rows] = await connection.execute(
      'SELECT ProductName FROM ProductsToTest WHERE IsActive = 1',
    );
    await connection.end();

    const products = rows as Array<{ ProductName: string }>;
    expect(products.length, 'expected at least one active product in ProductsToTest').toBeGreaterThan(0);

    const home = new HomePage(page);
    await home.open();

    for (const { ProductName } of products) {
      await home.search(ProductName);
      await expect(home.productNames().first()).toContainText(ProductName);
    }
  });
});
