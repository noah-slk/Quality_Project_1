import { Page, Locator } from '@playwright/test';
import { fa, faker } from '@faker-js/faker';

export class FormsPage {

firstName: Locator;
lastName: Locator;
email: Locator;
number: Locator;
gender: Locator;
submitButton: Locator;
    
    constructor(private page: Page) {
    this.firstName = this.page.locator('#firstName');
    this.lastName = this.page.locator('#lastName');
    this.email = this.page.locator('#userEmail');
    this.number = this.page.locator('#userNumber');
    this.gender = this.page.getByText('Other',{exact: true});
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });}
    

    async goto() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async fillForm() {
        await this.firstName.fill(faker.person.firstName());
        await this.lastName.fill(faker.person.lastName());
        await this.email.fill(faker.internet.email());
        await this.gender.click()
        await this.number.fill(faker.phone.number({ style: "human" }));
        await this.submitButton.click();
    }



}