/**
 * Created by Darma Putra
 * Authentication Test Cases
 */

import Login from "../../PageObject/loginPage";
import Dashboard from "../../PageObject/dashboardPage";

describe('Admin Login Page', () => {

    //Every test case will start with opening the login page
    beforeEach(() => {
        cy.visitApp('/login')
    })

    it('Login Test with Valid Credentials', () => {
        const login = new Login();
        const dashboard = new Dashboard();
         const { validEmail, validPassword } = Cypress.env('credentials');
        login.setEmail(validEmail);
        login.setPassword(validPassword);
        login.clickLogin();
        dashboard.availableCourtTitle();
    });

    it('Login Test with Invalid Credentials', () => {
        const login = new Login();
        login.setEmail('invalid@example.com');
        login.setPassword('wrongpassword');
        login.clickLogin();
        cy.get('[data-testid="toast-content"]').should('contain', 'Identitas tersebut tidak cocok dengan data kami.');
        // cy.screenshot('invalid_login_attempt'); // Optional: capture screenshot on failure
    });

    it('Login Test with Empty Credentials', () => {
        const login = new Login();
        login.clickLogin();
        cy.get('#input-1-messages > .v-messages__message').should('contain', 'Kolom ini harus diisi');
        cy.get('#input-3-messages > .v-messages__message').should('contain', 'Kolom ini harus diisi');
    });
    it('Login Test with Invalid Email Format', () => {
        const login = new Login();
        login.setEmail('invalid-email-format');
        login.errorEmailNotValid();
        login.clickLogin();
    })
})