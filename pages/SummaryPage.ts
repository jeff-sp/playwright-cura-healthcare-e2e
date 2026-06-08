import { type Page, type Locator } from '@playwright/test';
import { expect } from '../fixtures/pages.fixture';
import type { AppointmentData } from '../data/appointment.data';

export class SummaryPage {
  readonly page: Page;

  private readonly heading: Locator;
  private readonly facilityValue: Locator;
  private readonly readmissionValue: Locator;
  private readonly programValue: Locator;
  private readonly visitDateValue: Locator;
  private readonly commentValue: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Appointment Confirmation',
    });

    this.facilityValue = page.locator('#facility');
    this.readmissionValue = page.locator('#hospital_readmission');
    this.programValue = page.locator('#program');
    this.visitDateValue = page.locator('#visit_date');
    this.commentValue = page.locator('#comment');
  }

  async assertConfirmationMatches(data: AppointmentData): Promise<void> {
    await expect(this.page).toHaveURL(/#summary/);
    await expect(this.heading).toBeVisible();
    await expect(this.facilityValue).toHaveText(data.facility);
    await expect(this.readmissionValue).toHaveText(data.readmission ? 'Yes' : 'No');
    await expect(this.programValue).toHaveText(data.program);
    await expect(this.visitDateValue).toHaveText(data.visitDate);
    await expect(this.commentValue).toHaveText(data.comment);
  }
}
