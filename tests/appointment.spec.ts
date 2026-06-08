import { test } from '../fixtures/pages.fixture';
import { DEFAULT_APPOINTMENT } from '../data/appointment.data';

test.describe('CURA Healthcare — Appointment Booking', () => {

  test('books an appointment and confirmation matches submitted data', async ({
    authenticatedAppointmentPage,
    summaryPage,
  }) => {
    await authenticatedAppointmentPage.fillAndSubmit(DEFAULT_APPOINTMENT);
    await summaryPage.assertConfirmationMatches(DEFAULT_APPOINTMENT);
  });

  test('rejects login with invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('wrong', 'credentials');
    await loginPage.assertLoginFailed();
  });

  test.describe('Healthcare program variants', () => {
    const programVariants = ['Medicare', 'Medicaid', 'None'] as const;

    for (const program of programVariants) {
      test(`books appointment with ${program}`, async ({ authenticatedAppointmentPage, summaryPage }) => {
        await authenticatedAppointmentPage.fillAndSubmit({
          ...DEFAULT_APPOINTMENT,
          program,
        });

        await summaryPage.assertConfirmationMatches({
          ...DEFAULT_APPOINTMENT,
          program,
        });
      });
    }
  });
});
