import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class DetailCatalogPage {
    readonly page: Page;

    readonly courseTitle: Locator;
    readonly backToCoursesLink: Locator;
    readonly enrollButton: Locator;
    readonly enrollFreeButton: Locator;
    readonly continueCourseButton: Locator;

    readonly aboutSectionHeading: Locator;
    readonly curriculumSectionHeading: Locator;
    readonly reviewsSectionHeading: Locator;

    /** Enlaces del índice bajo “Contenido del curso” (scope: ancestro section del heading). */
    readonly curriculumLessonLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.courseTitle = page.getByRole("heading", { level: 1 });
        this.backToCoursesLink = page.getByRole("link", { name: "Cursos" });

        this.enrollButton = page.getByTestId('course-enroll-btn');
        this.enrollFreeButton = page.getByTestId('course-enroll-btn');

        this.continueCourseButton = page.getByTestId('course-continue-btn');
        
        this.aboutSectionHeading = page.getByRole("heading", { name: "Sobre" });
        this.curriculumSectionHeading = page.getByRole("heading", { name: "Contenido" });
        this.reviewsSectionHeading = page.getByRole("heading", { name: "Reseñas" });

        this.curriculumLessonLinks = page
            .getByRole("heading", { name: "Contenido del curso" })
            .locator("xpath=ancestor::section[1]")
            .getByRole("link");
    }

    curriculumLessonLinkByName(name: string | RegExp): Locator {
        return this.curriculumLessonLinks.filter({ hasText: name }).first();
    }

    @Steps("Open course detail by slug")
    async goto(slug: string) {
        await this.page.goto(`/es/courses/${slug}`);
    }

    @Steps("Click free enroll on course detail")
    async clickEnrollFree() {
        await this.enrollFreeButton.click();
    }

    @Steps("Continue to course content when already enrolled")
    async clickContinueCourse() {
        await this.continueCourseButton.click();
    }

    @Steps("Go back to courses catalog")
    async clickBackToCourses() {
        await this.backToCoursesLink.click();
    }
}
