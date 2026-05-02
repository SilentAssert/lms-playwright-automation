import { test, expect } from '@playwright/test';
import { navBar } from '../../src/components/navBar/navBar';
import { DashboardPage } from '../../src/pages/panel/dashboard.page';

test.describe('Gestión de sesión', {
  annotation: { type: 'Scenario', description: 'Session management'}},
() => {


  let menu: navBar;
  let dashboard: DashboardPage;

  test.beforeEach( async ({ page }) => {
    menu = new navBar(page);
    dashboard = new DashboardPage(page);
    await page.goto('/es/dashboard');
  });

  test('TC-07', {
    annotation: { type: 'Case', description: 'Logout invalidates access to protected dashboard'},
  }, async ({ page }) => {
    await dashboard.isStudentLogged();
    await menu.clickDashboardLogout();
    await page.goto('/es/dashboard');
    await expect(page, 'Page should be on login page').toHaveURL('/es/login');
  });

});
