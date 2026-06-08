import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { AppointmentData } from '../data/appointment.data';

export class SummaryPage extends BasePage {
  readonly heading: Locator;

  readonly facility = this.page.locator('#facility');
  readonly readmission = this.page.locator('#hospital_readmission');
  readonly program = this.page.locator('#program');
  readonly visitDate = this.page.locator('#visit_date');
  readonly comment = this.page.locator('#comment');

  constructor(page: Page) {
    super(page);

    this.heading = page.getByRole('heading', {
      name: 'Appointment Confirmation',
    });
  }

  async assertConfirmationMatches(data: AppointmentData) {
    await this.expectUrl(/#summary/);

    await expect(this.heading).toBeVisible();

    await expect(this.facility).toHaveText(data.facility);
    await expect(this.readmission).toHaveText(
      data.readmission ? 'Yes' : 'No'
    );
    await expect(this.program).toHaveText(data.program);
    await expect(this.visitDate).toHaveText(data.visitDate);
    await expect(this.comment).toHaveText(data.comment);
  }
}
