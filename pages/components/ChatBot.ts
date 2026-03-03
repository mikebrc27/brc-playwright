import { Page, FrameLocator, Locator, expect } from '@playwright/test';


export class ChatBotComponent {
    readonly page: Page;
    readonly iframe: FrameLocator;
    readonly chatbotIcon: Locator;
    readonly textInputArea: Locator;
    readonly submitButton: Locator;
    readonly chatBotResponse: Locator;

    
    
  constructor(page: Page) {
    this.page = page;
    this.iframe = page.frameLocator('iframe[title="Wix Chat"]');
    this.chatbotIcon = this.iframe.locator('div[data-hook="chat-widget"]')
    this.textInputArea = this.iframe.locator('textarea[data-hook="input"]');
    this.submitButton = this.iframe.locator('button[data-hook="send-button"]');
    this.chatBotResponse = this.iframe.locator('div[data-hook="bubble"]');
  }

  clickChatbotIcon() {
    return this.chatbotIcon.click();
  }

  enterMessage(message: string) {
    return this.textInputArea.fill(message);
  }

  submitMessage() {
    return this.submitButton.click();
  }

  async verifyLastResponse(expectedResponse: string) {
    const responseBubble = this.chatBotResponse.filter({ hasText: expectedResponse });
    await expect(responseBubble).toBeVisible({ timeout: 10000 });
  }
}