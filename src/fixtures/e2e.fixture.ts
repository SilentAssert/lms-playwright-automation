import { expect, test as base } from '@playwright/test';
import { navBar } from '../components/navBar/navBar';
import { navAside } from '../components/navAside/navAside';
import { CatalogPage } from '../pages/courses/catalog.page';
import { ClassroomPage } from '../pages/courses/classroom.page';
import { DashboardPage } from '../pages/panel/dashboard.page';
import { DetailCatalogPage } from '../pages/courses/detail-catalog.page';
import { QuizPage } from '../pages/courses/quiz.page';

type E2EFixtures = {
  menu: navBar;
  aside: navAside;
  dashboard: DashboardPage;
  catalog: CatalogPage;
  detailCatalog: DetailCatalogPage;
  classroom: ClassroomPage;
  quiz: QuizPage;
};

export const test = base.extend<E2EFixtures>({
  menu: async ({ page }, use) => {
    await use(new navBar(page));
  },
  aside: async ({ page }, use) => {
    await use(new navAside(page));
  },
  dashboard: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  catalog: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },
  detailCatalog: async ({ page }, use) => {
    await use(new DetailCatalogPage(page));
  },
  classroom: async ({ page }, use) => {
    await use(new ClassroomPage(page));
  },
  quiz: async ({ page }, use) => {
    await use(new QuizPage(page));
  },

});

export { expect };
