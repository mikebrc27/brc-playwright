import { Page, Locator } from '@playwright/test';

export class ServicesPage {
  readonly page: Page;
  readonly path: string;

  constructor(page: Page) {
    this.page = page;
    this.path = '/solutions';

  }

   async goto() {
    // Navigates using the base URL from your playwright.config.ts
    await this.page.goto(this.path);
  }
}
