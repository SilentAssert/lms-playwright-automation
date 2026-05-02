import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class navBar {

    readonly page: Page;
    readonly loginSectionButton: Locator;
    readonly dashboardMenuButton: Locator;
    readonly dashboardMyPanelLink: Locator;
    readonly dashboardMyCoursesLink: Locator;
    readonly dashboardMyCertificatesLink: Locator;
    readonly dashboardProfileLink: Locator;
    readonly dashboardLogoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginSectionButton = page.getByTestId('nav-login-btn');
        this.dashboardMenuButton = page.getByRole('button', { name: 'Dashboard ▾' });
        this.dashboardMyPanelLink = page.getByRole('link', { name: 'Mi panel', exact: true });
        this.dashboardMyCoursesLink = page.getByRole('link', { name: 'Mis cursos', exact: true });
        this.dashboardMyCertificatesLink = page.getByRole('link', { name: 'Mis certificados' });
        this.dashboardProfileLink = page.getByRole('link', { name: 'Perfil' });
        this.dashboardLogoutLink = page.getByRole('link', { name: 'Cerrar sesión' });
    }

    @Steps('Click login section')
    async clickLoginSection() {
          await this.loginSectionButton.click();
    }

    @Steps('Open dashboard dropdown')
    async clickDashboardMenu() {
          await this.dashboardMenuButton.click();
    }

    @Steps('Open dashboard menu and click dashboard my panel')
    async clickDashboardMyPanel() {
          await this.clickDashboardMenu();
          await this.dashboardMyPanelLink.click();
    }

    @Steps('Open dashboard menu and click dashboard my courses')
    async clickDashboardMyCourses() {
          await this.clickDashboardMenu();
          await this.dashboardMyCoursesLink.click();
    }

    @Steps('Open dashboard menu and click dashboard my certificates')
    async clickDashboardMyCertificates() {
          await this.clickDashboardMenu();
          await this.dashboardMyCertificatesLink.click();
    }

    @Steps('Open dashboard menu and click dashboard profile')
    async clickDashboardProfile() {
          await this.clickDashboardMenu();
          await this.dashboardProfileLink.click();
    }

    @Steps('Open dashboard menu and click dashboard logout')
    async clickDashboardLogout() {
          await this.clickDashboardMenu();
          await this.dashboardLogoutLink.click();
    }
  
}