import { Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class Cookies {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    @Steps('Click accept cookies')
    async clickAcceptCookies() {
        await this.page.getByTestId('cookie-accept-all').click();
    }
  
}