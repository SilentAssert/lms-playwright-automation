import { expect, Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";


export class LoginPage {

    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByTestId('auth-email');
        this.passwordInput = page.getByTestId('auth-password');
        this.loginButton = page.getByTestId('auth-submit');
        this.invalidCredentialsMessage = page.getByTestId('auth-error');
    }

    @Steps('Fill email')
    async fillEmail(user: string) {
        await expect(this.page.getByTestId('auth-email')).toBeEnabled({ timeout: 3000});
        await this.emailInput.fill(user);
    }

    @Steps('Fill password')
    async fillPassword(password: string) {  
        await expect(this.page.getByTestId('auth-password')).toBeEnabled({ timeout: 3000});
        await this.passwordInput.fill(password);
    }
      
    @Steps('Click login user')
    async clickLoginUser() {
        await this.loginButton.click();
    }

    async loginUser(user: string, password: string) {
        await this.fillEmail(user);
        await this.fillPassword(password);
        await this.clickLoginUser();
    }
  
}