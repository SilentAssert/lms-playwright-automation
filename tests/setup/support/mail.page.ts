import { expect, type Locator, type Page } from '@playwright/test';
import { Steps } from '../../../src/utils/step.decorator';

export class MailPage {
  readonly page: Page;
  readonly consentCookiesButton: Locator;
  readonly closeAdsButton: Locator;
  readonly userInput: Locator;
  readonly loginButton: Locator;
  readonly refreshButton: Locator;
  readonly mailInbox: Locator;
  readonly confirmAccountButton: Locator;
  readonly deleteMailButton: Locator;
  readonly emptyInboxMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.consentCookiesButton = page.getByRole('button', { name: 'Consent' });
    this.closeAdsButton = page.getByRole('button', { name: /close ad/ }).or(page.getByRole('button', { name: /dismiss/ }));
    this.userInput = page.getByRole('textbox', { name: 'Login' });
    this.loginButton = page.getByTitle('Revisa el correo @yopmail.com');
    this.refreshButton = page.locator('#refresh');
    this.mailInbox = page.getByRole('button', { name: /Tester Testarudo/ });
    this.confirmAccountButton = page.locator('iframe[name="ifmail"]').contentFrame().getByRole('link', { name: 'Confirmar mi cuenta' });
    this.deleteMailButton = page.locator('iframe[name="ifmail"]').contentFrame().getByRole('button', { name: ' Eliminare' });
    this.emptyInboxMessage = page.getByText( /bandeja de entrada está/i);
  }

  @Steps('Dismiss ads if present')
  async dismissAdsIfPresent() {
    try {
      if (await this.closeAdsButton.first().isVisible({ timeout: 1000 })) {
        await this.closeAdsButton.first().click({ timeout: 1000 });
      }
    } catch {
      // Ads are external noise and should not fail setup.
    }
  }

  @Steps('Accept cookies')
  async acceptCookies() {
    await this.consentCookiesButton.click();
  }

  @Steps('Open inbox')
  async openInbox(name: string) {
    await this.page.goto(process.env.MAIL_URL!);
  
    await this.acceptCookies();
    await this.dismissAdsIfPresent();
  
    await this.userInput.fill(name);
    await this.dismissAdsIfPresent();
  
    await this.loginButton.click();
    await this.dismissAdsIfPresent();
  }

  @Steps('Click confirm account')
  async clickConfirmAccount() {
    await expect
      .poll(
        async () => {
          await this.refreshButton.click();
  
          return await this.confirmAccountButton.isVisible().catch(() => false);
        },
        {
          timeout: 30_000,
          intervals: [1_000, 2_000, 3_000, 5_000],
          message: 'Waiting for confirmation email to arrive',
        }
      )
      .toBeTruthy();
  
    await this.confirmAccountButton.click();
  }

  @Steps('Delete current email')
  async deleteCurrentEmail() {
    await this.dismissAdsIfPresent();
    await this.deleteMailButton.click({ timeout: 3000 });
  }
}