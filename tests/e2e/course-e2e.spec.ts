import { test, expect } from '../../src/fixtures/e2e.fixture';
import courses from '../../src/test-data/courses.json';

test.describe('Course E2E flow', {
  annotation: { type: 'Scenario', description: 'End-to-end course flow' }},
() => {

  test('TC-08', {
    annotation: { type: 'Case', description: 'Student completes full course and obtains certificate' },
  }, async ({ page, dashboard, aside, catalog, detailCatalog, classroom }) => {
    
    await test.step('Navigate from dashboard to course detail and start enrollment flow', async () => {
      await page.goto('es/dashboard');
      await aside.clickAvailableCourses();
      await expect(page, 'Page should be on courses catalog').toHaveURL('/es/courses');

      await catalog.clickCourseCardBySlug(courses.e2eEnrollmentCourse.slug);
      await expect(page, 'Page should be on course detail').toHaveURL(`/es/courses/${courses.e2eEnrollmentCourse.slug}`);

      await expect(detailCatalog.courseTitle, 'Course detail title should be visible').toBeVisible();
      await expect(detailCatalog.enrollButton, 'Enroll CTA should be visible to start enrollment process').toBeVisible();
    }, { box: true });


    await test.step('Enroll in course and open course content', async () => {
      await detailCatalog.clickEnrollFree();
      await expect(detailCatalog.continueCourseButton, 'Continue course button should be visible').toBeVisible();
      await detailCatalog.clickContinueCourse();
      await expect(classroom.lessonTitle, 'Lesson title should be visible').toBeVisible();
    });  
  });

});