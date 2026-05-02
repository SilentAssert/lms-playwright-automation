import { test, expect } from '@playwright/test';
import { navAside } from '../../src/components/navAside/navAside';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';
import { CoursesPage } from '../../src/pages/panel/courses.page';
import { DetailCatalogPage } from '../../src/pages/courses/detail-catalog.page';
import { ClassroomPage } from '../../src/pages/courses/classroom.page';
import { QuizPage } from '../../src/pages/courses/quiz.page';
import courseData from '../../src/test-data/courses.json';

test.describe('Enrolled course access', {
  annotation: { type: 'Scenario', description: 'Enrolled course access from courses panel' }},
() => {

  let aside: navAside;
  let dashboard: DashboardPage;
  let courses: CoursesPage;
  let detailCatalog: DetailCatalogPage;
  let classroom: ClassroomPage;  
  let quiz: QuizPage;


  test.beforeEach( async ({ page }) => {
    aside = new navAside(page);
    detailCatalog = new DetailCatalogPage(page);
    classroom = new ClassroomPage(page);
    await page.goto('/es/dashboard');
  });

  test('TC-01', {
    annotation: { type: 'Case', description: 'Enrolled course appears in dashboard panel' },
  }, async ({ page }) => {
    dashboard = new DashboardPage(page);

    await expect(page, 'Student should land on dashboard panel').toHaveURL('/es/dashboard');
    await expect(dashboard.totalCoursesCount, 'Total courses count should be visible').toBeVisible();
    await expect(dashboard.courseItemHeading(courseData.enrolledCourse.title), 'Course item heading should be visible').toBeVisible();
    await dashboard.clickContinueCourse(courseData.enrolledCourse.title);
    await expect(page, 'Course detail catalog page should load').toHaveURL('/es/courses/'+courseData.enrolledCourse.slug);

  });

  test('TC-02', {
    annotation: { type: 'Case', description: 'Enrolled course appears in dashboard courses panel and can be opened' },
  }, async ({ page }) => {
    courses = new CoursesPage(page);
    await aside.clickMyCourses();
    await expect(page, 'Student should land on courses panel').toHaveURL('/es/dashboard/courses');
    await expect(courses.myCoursesHeading, 'Mis cursos section should be visible').toBeVisible();
    await expect(courses.courseHeading(courseData.enrolledCourse.title), 'Course A should appear in the list').toBeVisible();

    await courses.clickCourseStartButton(courseData.enrolledCourse.title);
    await expect(page, 'Course detail catalog page should load').toHaveURL('/es/courses/'+courseData.enrolledCourse.slug);
    
    await detailCatalog.clickContinueCourse();
    await expect(classroom.classroomSidebar, 'Classroom sidebar should be visible in classroom page').toBeVisible();
  });

});
