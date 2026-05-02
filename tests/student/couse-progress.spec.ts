import { test, expect } from '@playwright/test';
import { ClassroomPage } from '../../src/pages/courses/classroom.page';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';
import courseData from '../../src/test-data/courses.json';

test.describe(
  'Course progress',
  { annotation: { type: 'Scenario', description: 'Course progress' } },
  () => {
    test('TC-06', {
      annotation: {
        type: 'Case',
        description:
          'Student can completed lesson and the progress should be updated',
      },
    }, async ({ page }) => {
      const classroom = new ClassroomPage(page);
      const dashboard = new DashboardPage(page);

      await classroom.goto(courseData.enrolledCourse.slug, courseData.enrolledCourse.lessons.accessibility);
      const progressBefore = await classroom.getCourseProgressPercent();

      await classroom.clickCompleteLesson();

      await expect
        .poll(() => classroom.getCourseProgressPercent(), {
          message: 'Course progress in classroom should increase after completing the lesson',
        })
        .toBeGreaterThan(progressBefore);

      await page.goto('/es/dashboard');
      await expect
        .poll(() => dashboard.getCourseProgressPercent(courseData.enrolledCourse.title), {
          message: 'Dashboard course card should show increased progress after lesson completion',
        })
        .toBeGreaterThan(progressBefore);
    });
  },
);
