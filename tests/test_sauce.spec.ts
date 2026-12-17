import { test, expect } from './myfixture';

/**
 * SauceDemo login smoke test. Uses the custom `LP` fixture (tests/myfixture.ts),
 * which constructs the LoginPage and navigates before the test body runs.
 */
test('standard user can log in and reach the inventory page', async ({ LP, page }) => {
  await LP.Login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/.*inventory\.html/);
});
