import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly makeAppointmentBtn: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    super(page);

    this.makeAppointmentBtn = page.getByRole('link', { name: 'Make Appointment' });
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.getByText(/login failed/i);
  }

  async open() {
    await this.goto('/profile.php#login');
  }

  async startAppointmentFlow() {
    await this.safeClick(this.makeAppointmentBtn);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.safeClick(this.loginBtn);
  }

  async assertLoginFailed() {
    await expect(this.errorAlert).toBeVisible();
    await expect(this.errorAlert).toContainText(/login failed/i);
  }
}
