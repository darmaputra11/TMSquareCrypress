/**
 * Created by Darma Putra
 * Authentication Commands
 */

import { loginViaUI } from "../auth.helper"

Cypress.Commands.add('visitApp', (path = '/') => {
  const basicAuth = Cypress.env('basicAuth')

  if (basicAuth?.enabled) {
    cy.visit(path, {
      auth: {
        username: basicAuth.username,
        password: basicAuth.password
      }
    })
  } else {
    cy.visit(path)
  }
})


Cypress.Commands.add('loginViaUI', () => {
  cy.session('admin-session', () => {
    loginViaUI()
  })
});

Cypress.Commands.add('OpenProtectedPage', (path) => {
  cy.loginViaUI();
  cy.visitApp(path);
});




