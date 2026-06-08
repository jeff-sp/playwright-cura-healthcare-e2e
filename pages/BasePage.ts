import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected page: Page) { }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async expectUrl(pathRegex: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pathRegex);
  }

  async safeClick(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();

    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }
}
