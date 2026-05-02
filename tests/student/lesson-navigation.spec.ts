import { test, expect } from '@playwright/test';
import { ClassroomPage } from '../../src/pages/courses/classroom.page';
import courseData from '../../src/test-data/courses.json';

test.describe('Lesson navigation', {
  annotation: { type: 'Scenario', description: 'Lesson navigation' }},
() => {
    let classroom: ClassroomPage;

    test('TC-07', {
      annotation: {type: 'Case', description: 'Navigate between lessons using next block button and sidebar menu'},
    }, async ({ page }) => {

      classroom = new ClassroomPage(page);

      await classroom.goto(courseData.enrolledCourse.slug, courseData.enrolledCourse.lessons.firstCommand);
      await expect(page).toHaveURL(`/es/courses/`+courseData.enrolledCourse.slug+`/lessons/`+courseData.enrolledCourse.lessons.firstCommand);

      await classroom.clickNextLesson();
      await expect(page).toHaveURL(`/es/courses/`+courseData.enrolledCourse.slug+`/lessons/`+courseData.enrolledCourse.lessons.accessibility);
      await classroom.clickOutlineLesson(new RegExp(courseData.enrolledCourse.outlineLessonLinkText, 'i'));
      await expect(page).toHaveURL(`/es/courses/`+courseData.enrolledCourse.slug+`/lessons/`+courseData.enrolledCourse.lessons.accessibility);

    });
  },
);
