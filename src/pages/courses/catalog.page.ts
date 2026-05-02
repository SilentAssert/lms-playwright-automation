import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class CatalogPage {
    readonly page: Page;

    readonly searchCoursesInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchCoursesInput = page.getByRole("textbox", { name: "Buscar cursos…" });
    }

    /** Tarjeta del listado: `data-testid="course-card-<slug>"`. */
    courseCardBySlug(slug: string): Locator {
        return this.page.getByTestId(`course-card-${slug}`);
    }

    @Steps("Click course card /{slug}/")
    async clickCourseCardBySlug(slug: string) {
        await this.courseCardBySlug(slug).click();
    }

    @Steps("Search courses")
    async searchCourses(searchTerm: string) {
        await this.searchCoursesInput.fill(searchTerm);
    }
}
