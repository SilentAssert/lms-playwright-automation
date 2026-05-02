import { expect, Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class RegisterPage {

    readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly registerButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.getByTestId('register-name');
        this.emailInput = page.getByTestId('register-email');
        this.passwordInput = page.getByTestId('register-password');
        this.confirmPasswordInput = page.getByTestId('register-confirm');
        this.registerButton = page.getByTestId('register-submit');
    }

    @Steps('Fill name')
    async fillName(name: string) {
        await expect(this.nameInput).toBeEnabled({ timeout: 3000});
        await this.nameInput.fill(name);
    }

    @Steps('Fill email')
    async fillEmail(email: string) {
        await expect(this.emailInput).toBeEnabled({ timeout: 3000});
        await this.emailInput.fill(email);
    }

    @Steps('Fill password')
    async fillPassword(password: string) {
        await expect(this.passwordInput).toBeEnabled({ timeout: 3000});
        await this.passwordInput.fill(password);
    }

    @Steps('Fill confirm password')
    async fillConfirmPassword(confirmPassword: string) {
        await expect(this.confirmPasswordInput).toBeEnabled({ timeout: 3000});
        await this.confirmPasswordInput.fill(confirmPassword);
    }

    @Steps('Click register')
    async clickRegister() {
        await this.registerButton.click();
    }
    
    @Steps('Register student')
    async registerStudent(name: string, email: string, password: string, confirmPassword: string) {
        await this.fillName(name);
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.fillConfirmPassword(confirmPassword);
        await this.clickRegister();
    }
}