/**
 * Created by Darma Putra
 * Login Page Object
 */

class Login {
    setEmail(email) {
        cy.get('#input-1').type(email)
    }
    setPassword(password) {
        cy.get('#input-3').type(password)
    }
    clickLogin() {
        cy.get('button[type="submit"]').click()
    }
    errorEmailNotValid() {
        cy.get('#input-1-messages > .v-messages__message').should('contain', 'Kolom Email harus berupa email yang valid');
    }
}

export default Login;