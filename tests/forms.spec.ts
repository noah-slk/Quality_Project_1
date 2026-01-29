import { test } from './pages/fixtures';

test('Remplir un formulaire', async ({ formsPage }) => {
  await formsPage.goto();
  await formsPage.fillForm();
});

test('go product',
 {
 tag: ['@test'] },

 async ({formsPage}) => {
 await formsPage.goto();
    await formsPage.fillForm();
 
 });

 test('environnement test',async ({page}) => {

 await page.goto(process.env.URL!);
 });