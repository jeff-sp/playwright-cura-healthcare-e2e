import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  private readonly makeAppointmentBtn: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginBtn: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;

    this.makeAppointmentBtn = page.getByRole('link', { name: 'Make Appointment' });
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.getByText(/login failed/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.makeAppointmentBtn.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}
