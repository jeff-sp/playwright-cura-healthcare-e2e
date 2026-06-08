import { test, expect } from '../fixtures/pages.fixture';
import { DEFAULT_APPOINTMENT } from '../data/appointment.data';

test.describe('CURA Healthcare — Appointment Booking', () => {

  test('books an appointment and confirmation matches submitted data', async ({
    authenticatedAppointmentPage,
    summaryPage,
  }) => {
    await authenticatedAppointmentPage.fillAndSubmit(DEFAULT_APPOINTMENT);
    await summaryPage.assertConfirmationMatches(DEFAULT_APPOINTMENT);
  });

  test('rejects login with invalid credentials', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('wrong', 'credentials');
    await page.pause();
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toContainText('Login failed! Please ensure the username and password are valid.');
  });

  const programVariants: Array<typeof DEFAULT_APPOINTMENT['program']> = [
    'Medicare',
    'Medicaid',
    'None',
  ];

  for (const program of programVariants) {
    test(`books appointment with ${program} healthcare program`, async ({
      authenticatedAppointmentPage,
      summaryPage,
    }) => {
      const data = { ...DEFAULT_APPOINTMENT, program };
      await authenticatedAppointmentPage.fillAndSubmit(data);
      await summaryPage.assertConfirmationMatches(data);
    });
  }
});
