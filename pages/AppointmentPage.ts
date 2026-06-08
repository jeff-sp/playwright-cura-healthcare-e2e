import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { AppointmentData } from '../data/appointment.data';

export class AppointmentPage extends BasePage {
  readonly facility = this.page.locator('#combo_facility');
  readonly readmission = this.page.locator('#chk_hospotal_readmission');

  readonly medicare = this.page.locator('#radio_program_medicare');
  readonly medicaid = this.page.locator('#radio_program_medicaid');
  readonly none = this.page.locator('#radio_program_none');

  readonly visitDate = this.page.locator('#txt_visit_date');
  readonly comment = this.page.locator('#txt_comment');
  readonly submitBtn = this.page.locator('#btn-book-appointment');

  async selectFacility(value: string) {
    await this.facility.selectOption(value);
  }

  async setReadmission(val: boolean) {
    val ? await this.readmission.check() : await this.readmission.uncheck();
  }

  async selectProgram(p: 'Medicare' | 'Medicaid' | 'None') {
    const map = {
      Medicare: this.medicare,
      Medicaid: this.medicaid,
      None: this.none,
    };
    await map[p].check();
  }

  /**
   * Fills the Visit Date field.
   * @param date - DD/MM/YYYY string (e.g. "30/06/2026")
   */
  async setVisitDate(date: string): Promise<void> {
    await this.visitDate.evaluate((el: any, value: string) => {
      const input = el as any;
      input.value = value;

      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, date);
  }

  async setComment(text: string) {
    await this.comment.fill(text);
  }

  async submit(): Promise<void> {
    await this.safeClick(this.submitBtn);
  }

  async fillAndSubmit(data: AppointmentData) {
    await this.selectFacility(data.facility);
    await this.setReadmission(data.readmission);
    await this.selectProgram(data.program);
    await this.setVisitDate(data.visitDate);
    await this.setComment(data.comment);
    await this.submit();
  }
}
