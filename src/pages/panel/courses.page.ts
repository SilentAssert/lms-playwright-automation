import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

/** Listado “Mis cursos” del área estudiante: `/es/dashboard/courses`. */
export class CoursesPage {
    readonly page: Page;

    readonly myCoursesHeading: Locator;
    readonly myCourseCard: Locator;
    readonly courseHeading: (courseName: string) => Locator;
    readonly courseStartButton: (courseName: string) => Locator;

    constructor(page: Page) {
        this.page = page;
        this.myCoursesHeading = page.getByRole("heading", { name: "Mis cursos", level: 2 });
        this.courseHeading = (courseTitle: string) => page.getByRole("heading", { name: courseTitle });
        this.myCourseCard = page.getByTestId( /my-course-card/ );
        this.courseStartButton = (courseName: string) => this.myCourseCard.filter({ has: page.getByRole("heading", { name: courseName }) }).getByTestId(/course-cta/);
    }

    @Steps('Click course start button')
    async clickCourseStartButton(courseName: string) {
        await this.courseStartButton(courseName).click();
    }
}
