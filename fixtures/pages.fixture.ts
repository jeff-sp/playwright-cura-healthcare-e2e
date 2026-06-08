import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AppointmentPage } from '../pages/AppointmentPage';
import { SummaryPage } from '../pages/SummaryPage';

type PageFixtures = {
  loginPage: LoginPage;
  appointmentPage: AppointmentPage;
  summaryPage: SummaryPage;
  authenticatedAppointmentPage: AppointmentPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  appointmentPage: async ({ page }, use) => {
    await use(new AppointmentPage(page));
  },

  summaryPage: async ({ page }, use) => {
    await use(new SummaryPage(page));
  },

  /**
   * Handle login automatically. Instantiated when test declares it as a paramter.
   */
  authenticatedAppointmentPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(
      process.env.CURA_USERNAME ?? 'John Doe',
      process.env.CURA_PASSWORD ?? 'ThisIsNotAPassword',
    );
    await use(new AppointmentPage(page));
  },
});

// Re-export expect so tests only import from one place
export { expect } from '@playwright/test';
