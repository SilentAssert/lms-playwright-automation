
import { test, expect } from '@playwright/test';
import { navBar } from '../../src/components/navBar/navBar';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';
import { LoginPage } from '../../src/pages/auth/login.page';
import { ProfilePage } from '../../src/pages/panel/profile.page';

test.describe('Data cleanup', {
  annotation: { type: 'Scenario', description: 'Data cleanup'}},
() => {

  let menu: navBar;
  let dashboard: DashboardPage;
  let profile: ProfilePage;
  let login: LoginPage;


  test.beforeEach( async ({ page }) => {
    menu = new navBar(page);
    dashboard = new DashboardPage(page);
    profile = new ProfilePage(page);
    login = new LoginPage(page);
    await page.goto('/es/dashboard');
  });

  test('TC-09 TEARDOWN', {
    annotation: { type: 'Case', description: 'Delete student account from profile'},
  }, async ({ page }) => {
    await dashboard.isStudentLogged();
    await menu.clickDashboardProfile();
    await profile.clickDeleteAccount();
    await profile.fillDeleteAccountModal(process.env.STUDENT_PASSWORD!);
    await profile.clickConfirmDeleteAccount();
    await expect(profile.page, 'Redirect to home page').toHaveURL(/\/es\/?$/);
    await expect(menu.loginSectionButton).toBeVisible();

    await menu.clickLoginSection();
    await login.loginUser(process.env.STUDENT_EMAIL!, process.env.STUDENT_PASSWORD!);
    await expect(login.invalidCredentialsMessage, 'Student deleted account should not allow login').toBeVisible();
    await dashboard.isStudentNotLogged();
    await page.close();
  });

});
