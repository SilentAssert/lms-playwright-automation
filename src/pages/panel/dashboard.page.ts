import { expect, Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class DashboardPage {

    readonly page: Page;
    readonly userInfo: Locator;
    readonly seeAllLink: Locator;
    readonly exploreCoursesLink: Locator;

    readonly totalCoursesCount: Locator;
    readonly inProgressCoursesCount: Locator;
    readonly completedCoursesCount: Locator;

    readonly courseItem: Locator;
    readonly courseItemHeading: (courseName: string) => Locator;
    readonly courseItemProgress: (courseName: string) => Locator;
    readonly continueCourseButton: (courseName: string) => Locator;



    constructor(page: Page) {
        this.page = page;
        this.userInfo = page.getByTestId('sidebar-footer');
        
        this.seeAllLink = page.getByRole('link', { name: 'Ver todos' });
        this.exploreCoursesLink = page.getByRole('link', { name: 'Explorar cursos' });

        this.totalCoursesCount = page.getByTestId('dashboard-stats-grid').locator('div', { hasText: 'Total' }).locator('div[class*="statValue"]');
        this.inProgressCoursesCount = page.getByTestId('dashboard-stats-grid').locator('div', { hasText: 'En progreso' }).locator('div[class*="statValue"]');
        this.completedCoursesCount = page.getByTestId('dashboard-stats-grid').locator('div', { hasText: 'Completados' }).locator('div[class*="statValue"]');
    
        this.courseItem =  page.getByTestId( /course-item/ );
        this.courseItemHeading = (courseName: string) => page.getByRole("heading", { name: courseName });
        this.courseItemProgress = (courseName: string) => this.courseItem.filter({ has: page.getByRole("heading", { name: courseName }) }).getByText('% completado')
        this.continueCourseButton = (courseName: string) => this.courseItem.filter({ has: page.getByRole("heading", { name: courseName }) }).getByRole('link', { name: 'Continuar' });
        
    }

    async isAdminLogged() {
        await expect(this.page, 'Page should be on admin dashboard').toHaveURL("/es/admin");
    }

    async isStudentLogged() {
        await expect(this.page, 'Page should be on student dashboard').toHaveURL("/es/dashboard");
    }

    async isStudentNotLogged() {
        await expect(this.page).toHaveURL("/es/login");
    }

    @Steps('Click see all')
    async clickSeeAll() {
        await this.seeAllLink.click();
    }

    @Steps('Click explore courses')
    async clickExploreCourses() {
        await this.exploreCoursesLink.click();
    }

    @Steps('Read course progress percent from dashboard course card')
    async getCourseProgressPercent(courseName: string): Promise<number> {
        const el = this.courseItemProgress(courseName);
        await el.waitFor({ state: 'visible' });
        const text = (await el.textContent())?.trim() ?? '';
        const match = text.match(/(\d+)\s*%/);
        if (!match) {
            throw new Error(`Could not parse course progress from dashboard card: "${text}"`);
        }
        return Number(match[1]);
    }

    @Steps('Click continue course')
    async clickContinueCourse(courseName: string) {
        await this.continueCourseButton(courseName).click();
    }
}