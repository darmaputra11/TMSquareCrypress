/**
 * Created by Darma Putra
 * Authentication Helper Functions
 */

import Login from "../e2e/PageObject/loginPage";
import Dashboard from "../e2e/PageObject/dashboardPage";

export const loginViaUI = () => {
  const { validEmail, validPassword } = Cypress.env('credentials');
  const login = new Login();
        const dashboard = new Dashboard();

  cy.visitApp('/login');

   login.setEmail(validEmail);
        login.setPassword(validPassword);
        login.clickLogin();
        dashboard.availableCourtTitle();

  // pastikan login sukses
  cy.url().should('not.include', '/login');
};
