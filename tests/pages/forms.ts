import { Page, Locator } from '@playwright/test';
import testData from '../../dataset/category.json' assert { type: 'json' };
import { fa, faker } from '@faker-js/faker';
export class FormsPage {

firstName: Locator;
lastName: Locator;
email: Locator;
number: Locator;
gender: Locator;
submitButton: Locator;
hobbiesCheckbox: Locator;
    
    constructor(private page: Page) {
    this.firstName = this.page.locator('#firstName');
    this.lastName = this.page.locator('#lastName');
    this.email = this.page.locator('#userEmail');
    this.number = this.page.locator('#userNumber');
    this.gender = this.page.getByText('Other',{exact: true});
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.hobbiesCheckbox = this.page.getByText('Sports'/*, {exact: true}*/);}
    

    async goto() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async fillForm() {
        await this.firstName.fill(testData.personne.firstName);
        await this.lastName.fill(testData.personne.lastName);
        await this.email.fill(faker.internet.email());
        await this.gender.click()
        await this.number.fill(faker.phone.number({ style: "human" }));
        await this.hobbiesCheckbox.click();
        await this.submitButton.click();
    }



}