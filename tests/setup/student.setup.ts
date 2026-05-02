import { test as setup, expect } from '@playwright/test';
import { Cookies } from '../../src/components/cookiesModal/cookies';
import { RegisterPage } from '../../src/pages/auth/register.page';
import { MailPage } from './support/mail.page';
import { navBar } from '../../src/components/navBar/navBar';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';
import { DetailCatalogPage } from '../../src/pages/courses/detail-catalog.page';
import { CatalogPage } from '../../src/pages/courses/catalog.page';
import courses from '../../src/test-data/courses.json';

setup('TC-00 SETUP', async ({ browser }) => {
  const context = await browser.newContext();
  const appPage = await context.newPage();
  const mailPageTab = await context.newPage();
  const cookies = new Cookies(appPage);
  const registerPage = new RegisterPage(appPage);
  const mailPage = new MailPage(mailPageTab);
  const menu = new navBar(appPage);
  const detailCatalogPage = new DetailCatalogPage(appPage);
  const catalogPage = new CatalogPage(appPage);
  const dashboardPage = new DashboardPage(appPage);
  await appPage.bringToFront();
  await appPage.goto('/es/register');
  await cookies.clickAcceptCookies();

  await registerPage.registerStudent(
    process.env.STUDENT_NAME!,
    process.env.STUDENT_EMAIL!,
    process.env.STUDENT_PASSWORD!,
    process.env.STUDENT_PASSWORD!
  );

  await mailPageTab.bringToFront();

  await mailPage.openInbox(process.env.STUDENT_NAME!);

  const [confirmationPage] = await Promise.all([
    context.waitForEvent('page'),
    mailPage.clickConfirmAccount(),
  ]);

  await confirmationPage.bringToFront();
    
  await confirmationPage.waitForLoadState('domcontentloaded');
  await confirmationPage.getByRole('link', { name: 'Iniciar sesión' }).click();

  await expect(confirmationPage).toHaveURL('/es/dashboard');

  await appPage.bringToFront();
  await expect(menu.dashboardMenuButton, 'Dashboard menu button should be visible').toBeVisible();
  
  await menu.clickDashboardMyPanel();
  await expect(dashboardPage.page, 'Page should be on dashboard').toHaveURL('/es/dashboard');
  
  await dashboardPage.clickExploreCourses();
  await expect(appPage, 'Page should be on courses catalog').toHaveURL('/es/courses');

  await catalogPage.clickCourseCardBySlug(courses.enrolledCourse.slug);
  await expect(appPage, 'Page should be on course detail').toHaveURL(`/es/courses/${courses.enrolledCourse.slug}`);

  await detailCatalogPage.clickEnrollFree();
  await expect(detailCatalogPage.continueCourseButton, 'Continue course button should be visible').toBeVisible();

  await confirmationPage.bringToFront();
  await confirmationPage.context().storageState({ path: 'config/student.auth.json' });
  await confirmationPage.close();

  await mailPageTab.bringToFront();
  await mailPage.deleteCurrentEmail();
  await expect(mailPage.emptyInboxMessage, 'Inbox should be empty').toBeVisible();
  await mailPageTab.close();

  

});