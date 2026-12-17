# Playwright GreenKart — UI Automation Suite

[![Playwright Tests](https://github.com/tharun1609/playwright_greenKart/actions/workflows/playwright.yml/badge.svg)](https://github.com/tharun1609/playwright_greenKart/actions/workflows/playwright.yml)

End-to-end UI automation built with **Playwright + TypeScript**, structured the way a
maintainable test suite should be: a Page Object Model, a custom test fixture, data-driven
tests, and CI that runs the whole suite on every push.

The suite targets two public practice applications:

- **GreenKart** — [rahulshettyacademy.com/seleniumPractise](https://rahulshettyacademy.com/seleniumPractise/) — product search / listing.
- **SauceDemo** — [saucedemo.com](https://www.saucedemo.com/) — authentication.

## What it demonstrates

| Capability | Where |
|---|---|
| **Page Object Model** | `pages/` — `BasePage`, `HomePage`, `LoginPage`, each exposing intent-level methods over `Locator` fields. |
| **Custom fixtures** | `tests/myfixture.ts` — a `LoginPage` fixture that constructs and navigates before the test body runs. |
| **Data-driven testing (JSON)** | `tests/test_greenkart.spec.ts` — one test per row of `data/products.json`. |
| **Data-driven testing (SQL)** | `tests/test_greenkart_db.spec.ts` — the same flow sourced from a MySQL table, gated behind env vars so it never breaks a clean run. |
| **Cross-browser** | `playwright.config.ts` — Chromium, Firefox, WebKit projects. |
| **CI** | `.github/workflows/playwright.yml` — installs browsers, runs the suite, uploads the HTML report. |

## Quickstart

```bash
npm ci
npx playwright install --with-deps
npm test                 # all browsers
npm run test:chromium    # Chromium only (fastest)
npm run report           # open the HTML report
```

No database or secrets are required — the MySQL suite is skipped automatically when it isn't
configured (see below).

## Project structure

```
pages/
  BasePage.ts            # shared page-object base (holds the page handle)
  HomePage.ts            # GreenKart product-listing page
  LoginPageSauce.ts      # SauceDemo login page
tests/
  myfixture.ts           # custom LoginPage fixture
  test_greenkart.spec.ts     # GreenKart search, data-driven from JSON
  test_greenkart_db.spec.ts  # GreenKart search, data-driven from MySQL (opt-in)
  test_sauce.spec.ts     # SauceDemo login smoke test
data/products.json       # test data for the JSON-driven suite
db/schema.sql            # schema + seed for the MySQL-driven suite
playwright.config.ts
.github/workflows/playwright.yml
```

## Optional: the MySQL-backed suite

`test_greenkart_db.spec.ts` proves the framework can drive UI tests from a live SQL source.
It is **skipped by default** so the suite stays green with no setup. To run it:

```bash
mysql -u root -p < db/schema.sql     # create + seed GreenKartAutomation.ProductsToTest
cp .env.example .env                 # then fill in DB_USER / DB_PASSWORD
npm test
```

Credentials are read from the environment only (`DB_HOST`, `DB_USER`, `DB_PASSWORD`,
`DB_NAME`) — never hardcoded, and `.env` is git-ignored.

## Notes

Built as a focused portfolio piece to exercise the patterns that matter in a real SDET
suite — stable locators, reusable page objects, externalized test data, and green CI —
against stable public demo apps so anyone can clone and run it.
