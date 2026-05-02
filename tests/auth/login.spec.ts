
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/auth/login.page';
import { Cookies } from '../../src/components/cookiesModal/cookies';
import { navBar } from '../../src/components/navBar/navBar';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login - flujo real desde Home",() => {

  let login: LoginPage;
  let cookies: Cookies;
  let menu: navBar;
  let dashboard: DashboardPage;

  test.beforeEach( async ({page}) => {
    login = new LoginPage(page);
    cookies = new Cookies(page);
    menu =new navBar(page);
    dashboard = new DashboardPage(page);
    await page.goto('/');
    await cookies.clickAcceptCookies();
    await menu.clickLoginSection();
  });

test('Login Admin', async ({ page }) => {
  await login.loginUser(process.env.ADMIN_EMAIL!, process.env.ADMIN_PASSWORD!);
  await expect(login.invalidCredentialsMessage,'Invalid credentials message should not be visible').not.toBeVisible();
  await dashboard.isAdminLogged();
  await expect(dashboard.userInfo,'User info should be visible').toBeVisible();
  await expect(dashboard.userInfo,'User info should contain the user name').toContainText(process.env.ADMIN_EMAIL!);
});

test('Login Student', async ({ page }) => {
  await login.loginUser(process.env.STUDENT_EMAIL!, process.env.STUDENT_PASSWORD!);
  await expect(login.invalidCredentialsMessage,'Invalid credentials message should not be visible').not.toBeVisible();
  await dashboard.isStudentLogged();
  await expect(dashboard.userInfo,'User info should be visible').toBeVisible();
  await expect(dashboard.userInfo,'User info should contain the user name').toContainText(process.env.STUDENT_EMAIL!);
});

test('Not valid User', async ({ page }) => {
  await login.loginUser(process.env.NOT_VALID_EMAIL!, process.env.NOT_VALID_PASSWORD!);
  await expect(login.invalidCredentialsMessage,'Invalid credentials message should be visible').toBeVisible();
  await dashboard.isStudentNotLogged();
  await page.close();
});

});
