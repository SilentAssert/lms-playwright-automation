import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class navAside {

    readonly page: Page;
    readonly myPanelLink: Locator;
    readonly myCoursesLink: Locator;
    readonly certificatesLink: Locator;
    readonly availableCoursesLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myPanelLink = page.getByTestId('nav-dashboard');
        this.myCoursesLink = page.getByTestId('nav-courses');
        this.certificatesLink = page.getByTestId('nav-certificates');
        this.availableCoursesLink = page.getByRole('link', { name: 'Cursos Disponibles' });
    }

    @Steps('Go to my panel')
    async clickMyPanel() {
        await this.myPanelLink.click();
    }

    @Steps('Go to my courses')
    async clickMyCourses() {
        await this.myCoursesLink.click();
    }

    @Steps('Go to certificates')
    async clickCertificates() {
        await this.certificatesLink.click();
    }

    @Steps('Go to available courses')
    async clickAvailableCourses() {
        await this.availableCoursesLink.click();
    }
}
