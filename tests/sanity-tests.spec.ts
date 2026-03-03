import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { VisionPage } from '../pages/VisionPage';
import { ServicesPage } from '../pages/ServicesPage';
import { BlogsPage } from '../pages/BlogsPage';
import { FooterComponent} from '../pages/components/Footer';
import { ChatBotComponent } from '../pages/components/ChatBot';

test('BRC Footer Test', async ({ page }) => {
  const homePage = new HomePage(page);
  const visionPage = new VisionPage(page);
  const servicesPage = new ServicesPage(page);
  const blogsPage = new BlogsPage(page);
  const footer = new FooterComponent(page);

  //Home Page
  await page.goto(homePage.path);
  await footer.validateOfficeAddresses();
  //await page.waitForTimeout(5000);
  //Services Page
  await page.goto(servicesPage.path);
  await footer.validateOfficeAddresses();
  //await page.waitForTimeout(5000);
  
  //Vision Page
  await page.goto(visionPage.path);
  //await page.waitForTimeout(5000);
  await footer.validateOfficeAddresses();

  //Blogs Page
  await page.goto(blogsPage.path);
  //await page.waitForTimeout(5000);
  await footer.validateOfficeAddresses();

});

test('BRC Chatbot Test', async ({ page }) => {
  const CHATBOT_DEFAULT_RESPONSE = "Hey there, please leave your details so we can contact you even if you are no longer on the site."

  const homePage = new HomePage(page);
  const chatBotComponent = new ChatBotComponent(page);
  await page.goto(homePage.path);
  
  await expect(chatBotComponent.chatbotIcon).toBeVisible({ timeout: 5000 });
  await chatBotComponent.clickChatbotIcon();
  //await page.waitForTimeout(5000);
  await chatBotComponent.enterMessage('Hello');
  //await page.waitForTimeout(5000);
  await chatBotComponent.submitMessage();
  //await page.waitForTimeout(5000);
  await chatBotComponent.verifyLastResponse(CHATBOT_DEFAULT_RESPONSE);
});

