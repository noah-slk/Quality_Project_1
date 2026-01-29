import { test, expect } from '@playwright/test';

/*
test('textBox', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  // Click the get started link.
  await page.locator('#userName').fill('John Doe');
  await page.locator('#userEmail').fill('bernard.TapieleDouilleur@gmail.com');
  await page.locator('#currentAddress').fill('lavidaloca');
  await page.locator('#permanentAddress').fill('carpediem');
  // Expects page to have a heading with the name of Installation.
  await page.getByTestId('submit').click();
});*/

/*test('textBox', async ({ page }) => {
  await page.goto('https://demoqa.com');

  await page.locator('div').filter({ hasText: /^Elements$/ }).click();


  // Click the get started link.
  await page.locator('#userName').fill('John Doe');
  await page.locator('#userEmail').fill('bernard.TapieleDouilleur@gmail.com');
  await page.locator('#currentAddress').fill('lavidaloca');
  await page.locator('#permanentAddress').fill('carpediem');
  // Expects page to have a heading with the name of Installation.
  await page.getByTestId('submit').click();
  await page.locator('#userName').fill('John Doe');
  await page.locator('#userEmail').fill('bernard.TapieleDouilleur@gmail.com');
  await page.locator('#currentAddress').fill('lavidaloca');
  await page.locator('#permanentAddress').fill('carpediem');
  // Expects page to have a heading with the name of Installation.
  await page.getByTestId('submit').click();});*/


 /* test('textBox', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  await page.locator('#oldSelectMenu').selectOption('5');
  await expect(page.locator('#oldSelectMenu')).toHaveValue('5');
  await page.locator('#cars').selectOption(['volvo', 'audi']);

});*/

/*test('Upload', async ({ page }) => {
  await page.goto('https://demoqa.com/upload-download');
  await page.locator('#oldSelectMenu').selectOption('5');
  await expect(page.locator('#oldSelectMenu')).toHaveValue('5');
  await page.locator('#cars').selectOption(['volvo', 'audi']);

});*/


test('Forms', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.locator('#firstName').fill('John');
  await page.locator('#lastName').fill('Doe');
  await page.locator('#userNumber').fill('0123456789');
  await page.getByText('Male', {exact: true}).check();
  await page.locator('#submit').click();
});