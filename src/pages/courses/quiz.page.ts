import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

/**
 * Examen tipo quiz en staging:
 * - Hub (antes de entrar): `/es/courses/:courseSlug/lessons/:lessonSlug`
 * - Cuestionario activo: `/es/courses/:courseSlug/lessons/:lessonSlug/quiz`
 */
export class QuizPage {
    readonly page: Page;

    readonly startQuizLink: Locator;
    readonly hubPreviousLink: Locator;
    readonly hubFinishCourseLink: Locator;

    readonly closeQuizLink: Locator;
    readonly questionHeading: Locator;
    readonly progressLabel: Locator;
    readonly nextQuestionButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.startQuizLink = page.getByRole("link", { name: /Iniciar quiz/i });
        this.hubPreviousLink = page.getByRole("link", { name: "← Anterior" });
        this.hubFinishCourseLink = page.getByRole("link", { name: /Finalizar curso/i });

        this.closeQuizLink = page.getByRole("link", { name: "✕" });
        this.questionHeading = page.getByRole("heading", { level: 2 });
        this.progressLabel = page.getByText(/Pregunta\s+\d+\s+de\s+\d+/);
        this.nextQuestionButton = page.getByRole("button", { name: /Siguiente/i });
    }

    answerOptionByLetter(letter: "A" | "B" | "C" | "D"): Locator {
        return this.page.getByRole("button", { name: new RegExp(`^${letter}\\s`) });
    }

    @Steps("Open quiz runner by course and lesson slug")
    async goto(courseSlug: string, lessonSlug: string) {
        await this.page.goto(`/es/courses/${courseSlug}/lessons/${lessonSlug}/quiz`);
    }

    @Steps("Start quiz from exam lesson hub")
    async clickStartQuiz() {
        await this.startQuizLink.click();
    }

    @Steps("Go to previous block from exam hub")
    async clickHubPrevious() {
        await this.hubPreviousLink.click();
    }

    @Steps("Finish course from exam hub")
    async clickHubFinishCourse() {
        await this.hubFinishCourseLink.click();
    }

    @Steps("Close quiz overlay")
    async clickCloseQuiz() {
        await this.closeQuizLink.click();
    }

    @Steps("Select quiz answer by letter label")
    async clickAnswerByLetter(letter: "A" | "B" | "C" | "D") {
        await this.answerOptionByLetter(letter).click();
    }

    @Steps("Go to next quiz question")
    async clickNextQuestion() {
        await this.nextQuestionButton.click();
    }
}
