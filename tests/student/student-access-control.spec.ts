import { test, expect, type Page } from '@playwright/test';
import { ClassroomPage } from '../../src/pages/courses/classroom.page';
import courseData from '../../src/test-data/courses.json';

const ADMIN_PATH = '/es/admin';



test.describe('Student access control', {
  annotation: { type: 'Scenario', description: 'Access control' }},
() => {

  let classroom: ClassroomPage;

  test.beforeEach( async ({ page }) => {
    classroom = new ClassroomPage(page);
  });

  test('TC-04', {
    annotation: { type: 'Case', description: 'Student cannot access lesson or quiz from non-enrolled course' },
  }, async ({ page }) => {
    await classroom.goto(courseData.nonEnrolledCourse.slug, courseData.nonEnrolledCourse.lessons.sampleLesson);
    await expect(classroom.notFoundMessage, 'Lesson not found message should be visible').toBeVisible();
    await classroom.backToCourseLink.click();
    await expect(page, 'Student should be redirected to course detail').toHaveURL(`/es/courses/${courseData.nonEnrolledCourse.slug}`);

    await classroom.goto(courseData.nonEnrolledCourse.slug, courseData.nonEnrolledCourse.lessons.finalExam);    
    await expect(classroom.notFoundMessage, 'Quiz not found message should be visible').toBeVisible();
    await classroom.backToCourseLink.click();
    await expect(page, 'Student should be redirected to lesson page').toHaveURL(`/es/courses/${courseData.nonEnrolledCourse.slug}`)

  });


  test('TC-05', {
    annotation: { type: 'Case', description: 'Student cannot access admin area' },
  }, async ({ page }) => {
    await page.goto(ADMIN_PATH);
    await expect(page, 'Student must not stay in admin area').not.toHaveURL(ADMIN_PATH);
    await expect(page, 'Student should be redirected to login or dashboard').toHaveURL(/\/es\/(dashboard|login)/);
  });

});
