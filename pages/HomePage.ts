import { Page, Locator, FrameLocator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly path: string;
  readonly brcHeader: Locator; // move to header component
  readonly chatbotFrame: FrameLocator;
  readonly chatbotIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.path = '';
    this.brcHeader = page.locator('header#SITE_HEADER');
    this.chatbotFrame = page.frameLocator('iframe[title="Wix Chat"]');
    this.chatbotIcon = this.chatbotFrame.locator('div[data-hook="chat-widget"]')

  }

   async goto() {
    // Navigates using the base URL from your playwright.config.ts
    await this.page.goto(this.path);
    await expect(this.brcHeader).toBeVisible({ timeout: 5000 });
  }
}
