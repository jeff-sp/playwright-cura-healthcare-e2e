import { type Page, type Locator, expect } from '@playwright/test';
import type { AppointmentData } from '../data/appointment.data';

export class AppointmentPage {
  readonly page: Page;
  readonly facilitySelect: Locator;
  readonly readmissionCheckbox: Locator;
  readonly medicareRadio: Locator;
  readonly medicaidRadio: Locator;
  readonly noneRadio: Locator;
  readonly visitDateInput: Locator;
  readonly visitDateCalendarToggle: Locator;
  readonly commentInput: Locator;
  readonly bookAppointmentBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.facilitySelect = page.locator('#combo_facility');
    this.readmissionCheckbox = page.locator('#chk_hospotal_readmission');
    this.medicareRadio = page.locator('#radio_program_medicare');
    this.medicaidRadio = page.locator('#radio_program_medicaid');
    this.noneRadio = page.locator('#radio_program_none');
    this.visitDateInput = page.locator('#txt_visit_date');
    this.visitDateCalendarToggle = page
      .locator("div.input-group.date[data-provide='datepicker'] .input-group-addon");

    this.commentInput = page.locator('#txt_comment');
    this.bookAppointmentBtn = page.locator('#btn-book-appointment');
  }

  async goto(): Promise<void> {
    await this.page.goto('/appointment.php');
  }

  async selectFacility(facility: string): Promise<void> {
    await this.facilitySelect.selectOption(facility);
  }

  async setReadmission(check: boolean): Promise<void> {
    if (check) {
      await this.readmissionCheckbox.check();
    } else {
      await this.readmissionCheckbox.uncheck();
    }
  }

  async selectProgram(program: 'Medicare' | 'Medicaid' | 'None'): Promise<void> {
    const radio: Record<string, Locator> = {
      Medicare: this.medicareRadio,
      Medicaid: this.medicaidRadio,
      None: this.noneRadio,
    };
    await radio[program].check();
  }

  /**
   * Fills the Visit Date field.
   * @param date - DD/MM/YYYY string (e.g. "30/06/2026")
   */
  async setVisitDate(date: string): Promise<void> {
    await this.visitDateInput.evaluate((el, value) => {
      const input = el as HTMLInputElement;
      input.value = value;

      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, date);

    await expect(this.visitDateInput).toHaveValue(date);
  }

  async setComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }

  async submit(): Promise<void> {
    await this.bookAppointmentBtn.click();
  }

  async fillAndSubmit(data: AppointmentData): Promise<void> {
    await this.selectFacility(data.facility);
    await this.setReadmission(data.readmission);
    await this.selectProgram(data.program);
    await this.setVisitDate(data.visitDate);
    await this.setComment(data.comment);
    await this.submit();
  }
}
