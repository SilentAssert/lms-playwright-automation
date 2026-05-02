import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class ClassroomPage {
    readonly page: Page;

    readonly backToCourseLink: Locator;
    readonly lessonTitle: Locator;
    readonly lessonCompleteButton: Locator;
    readonly nextLessonButton: Locator;
    readonly classroomSidebar: Locator;
    readonly outlineLessonButtons: Locator;
    readonly courseProgress: Locator;

    readonly startQuizButton: Locator;
    readonly finishCourseButton: Locator;
    readonly notFoundMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backToCourseLink = page.getByRole("link", { name: /Volver al curso/i });
        this.lessonTitle = page.getByRole("heading", { level: 1 });
        
        this.classroomSidebar = page.getByTestId("lesson-sidebar");
        this.outlineLessonButtons = page.getByTestId("lesson-sidebar").getByRole("link");
        this.courseProgress = this.classroomSidebar.getByText("%");

        this.lessonCompleteButton = page.getByTestId('lesson-complete-btn');
        this.nextLessonButton = page.getByTestId('lesson-next-btn');
        this.startQuizButton = page.getByTestId('lesson-quiz-start-btn');
        this.finishCourseButton = page.getByTestId('lesson-finish-btn');
        this.notFoundMessage = page.getByText('Lección no encontrada').or(page.getByText('Lesson 403'));
    }

    outlineLessonButtonByName(name: string | RegExp): Locator {
        return this.outlineLessonButtons.filter({ hasText: name }).first();
    }

    @Steps("Open lesson from sidebar by title match")
    async clickOutlineLesson(name: string | RegExp) {
        await this.outlineLessonButtonByName(name).click();
    }

    @Steps("Open lesson by course and lesson slug")
    async goto(courseSlug: string, lessonSlug: string) {
        await this.page.goto(`/es/courses/${courseSlug}/lessons/${lessonSlug}`);
    }

    @Steps("Go back from lesson to course overview")
    async clickBackToCourse() {
        await this.backToCourseLink.click();
    }

    @Steps("Mark lesson complete or toggle completion control")
    async clickCompleteLesson() {
        await this.lessonCompleteButton.click();
    }

    @Steps("Read course progress percent from lesson sidebar")
    async getCourseProgressPercent(): Promise<number> {
        const el = this.courseProgress.first();
        await el.waitFor({ state: "visible" });
        const text = (await el.textContent())?.trim() ?? "";
        const match = text.match(/(\d+)\s*%/);
        if (!match) {
            throw new Error(`Could not parse course progress from sidebar text: "${text}"`);
        }
        return Number(match[1]);
    }

    @Steps("Navigate to next lesson block")
    async clickNextLesson() {
        await this.nextLessonButton.click();
    }

    @Steps("Start quiz")
    async clickFinalQuiz() {
        await this.startQuizButton.click();
    }
}
