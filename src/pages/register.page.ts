import { Locator, Page } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;

    // Déclarer les sélecteurs des éléments du formulaire
    readonly signupHeading: Locator;
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signupButton: Locator;
    readonly cookiePopup: Locator;
    readonly accountInformationHeading: Locator;
    readonly titleMrRadio: Locator;
    readonly titleMrsRadio: Locator;
    readonly accountNameInput: Locator;
    readonly accountEmailInput: Locator;
    readonly passwordInput: Locator;
    readonly birthDaySelect: Locator;
    readonly birthMonthSelect: Locator;
    readonly birthYearSelect: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signupHeading = this.page.getByRole('heading', { name: 'New User Signup!' });
        this.signupNameInput = this.page.locator('[data-qa="signup-name"]');
        this.signupEmailInput = this.page.locator('[data-qa="signup-email"]');
        this.signupButton = this.page.locator('[data-qa="signup-button"]');
        this.cookiePopup = this.page.locator('button[aria-label="Consent"]');
        this.accountInformationHeading = this.page.getByRole('heading', { name: 'Enter Account Information' });
        this.titleMrRadio = this.page.locator('#id_gender1');
        this.titleMrsRadio = this.page.locator('#id_gender2');
        this.accountNameInput = this.page.locator('[data-qa="name"]');
        this.accountEmailInput = this.page.locator('[data-qa="email"]');
        this.passwordInput = this.page.locator('[data-qa="password"]');
        this.birthDaySelect = this.page.locator('[data-qa="days"]');
        this.birthMonthSelect = this.page.locator('[data-qa="months"]');
        this.birthYearSelect = this.page.locator('[data-qa="years"]');
        this.firstNameInput = this.page.locator('[data-qa="first_name"]');
        this.lastNameInput = this.page.locator('[data-qa="last_name"]');
        this.addressInput = this.page.locator('[data-qa="address"]');
        this.countrySelect = this.page.locator('[data-qa="country"]');
        this.stateInput = this.page.locator('[data-qa="state"]');
        this.cityInput = this.page.locator('[data-qa="city"]');
        this.zipcodeInput = this.page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = this.page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = this.page.locator('[data-qa="create-account"]');
        this.accountCreatedHeading = this.page.locator('[data-qa="account-created"]');
    }

    // Définition des méthodes
    async navigate(): Promise<void> {
        const baseUrl = process.env.BASE_URL || 'https://automationexercise.com';
        await this.page.goto(new URL('/login', baseUrl).toString());
        await this.acceptCookiePopup();
        await this.signupHeading.click();
    }

    async fillName(name: string): Promise<void> {
        await this.signupNameInput.fill(name);
    }

    async fillEmail(email: string): Promise<void> {
        await this.signupEmailInput.fill(email);
    }

    async clickSignup(): Promise<void> {
        await this.signupButton.click();
    }

    async acceptCookiePopup(): Promise<void> {
        if (await this.cookiePopup.isVisible()) {
            await this.cookiePopup.click();
        }
    }

    async selectTitle(title: 'Mr.' | 'Mrs.'): Promise<void> {
        const titleRadio = title === 'Mr.' ? this.titleMrRadio : this.titleMrsRadio;
        await titleRadio.check();
    }

    async fillAccountPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async selectBirthDay(day: string): Promise<void> {
        await this.birthDaySelect.selectOption({ label: day });
    }

    async selectBirthMonth(month: string): Promise<void> {
        await this.birthMonthSelect.selectOption({ label: month });
    }

    async selectBirthYear(year: string): Promise<void> {
        await this.birthYearSelect.selectOption({ label: year });
    }

    async fillFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }

    async fillLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async fillAddress(address: string): Promise<void> {
        await this.addressInput.fill(address);
    }

    async selectCountry(country: string): Promise<void> {
        await this.countrySelect.selectOption({ label: country });
    }

    async fillState(state: string): Promise<void> {
        await this.stateInput.fill(state);
    }

    async fillCity(city: string): Promise<void> {
        await this.cityInput.fill(city);
    }

    async fillZipcode(zipcode: string): Promise<void> {
        await this.zipcodeInput.fill(zipcode);
    }

    async fillMobileNumber(mobileNumber: string): Promise<void> {
        await this.mobileNumberInput.fill(mobileNumber);
    }

    async clickCreateAccount(): Promise<void> {
        await this.createAccountButton.click();
    }
}
