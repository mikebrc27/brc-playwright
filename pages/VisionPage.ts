import { Page, Locator } from '@playwright/test';

export class VisionPage {
  readonly page: Page;
  readonly path: string;
  readonly brcHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.path = '/vision';
    this.brcHeader = page.locator('header#SITE_HEADER');

  }

   async goto() {
    // Navigates using the base URL from your playwright.config.ts
    await this.page.goto(this.path);
  }
}
