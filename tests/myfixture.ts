import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPageSauce';

type MyFixtures = {
    LP: LoginPage;
};

export const test = base.extend<MyFixtures>({
    // Fixed: Added parentheses around ({ page }, use)
    LP: async ({ page }, use) => {
        const loginpage = new LoginPage(page);
        await loginpage.navigate();
        await use(loginpage);
    }
});

export { expect } from '@playwright/test';
