import { Page, expect } from '@playwright/test';

export class FooterComponent {
    readonly page;
    readonly container

    private readonly US_OFFICE_ADDRESS = '1177 Sixth Avenue, 5th Floor, New York, NY 10036';
    private readonly CA_OFFICE_ADDRESS = '117 Peter Street, # 208, Toronto, ON M5V 0M3';
    private readonly INDIA_OFFICE_ADDRESS = '10th floor, Tower-B Unitech Cyber Park, Sector 39, Gurugram, Haryana 122001';

  constructor(page: Page) {
    this.page = page;

    this.container = page.locator('[data-mesh-id*="SITE_FOOTER"][data-testid="inline-content"]');
  }



  async validateOfficeAddresses() {
    await expect(this.container).toContainText(this.CA_OFFICE_ADDRESS);
    await expect(this.container).toContainText(this.US_OFFICE_ADDRESS, {timeout: 10000});
    await expect(this.container).toContainText(this.INDIA_OFFICE_ADDRESS);
  }
}