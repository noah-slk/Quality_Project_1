import {test as base} from '@playwright/test';
import { FormsPage } from './forms.ts';

type FormsFixture = {
  formsPage: FormsPage;
};

const test = base.extend<FormsFixture>({
  formsPage: async ({ page }, use) => {
    const formsPage = new FormsPage(page);
    await use(formsPage);
  },
});

const expect = base.expect;

export { test, expect };