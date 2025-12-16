declare namespace Cypress {
    interface Chainable<Subject> {
        visitApp(path?: string): Chainable<any>
        loginViaUI(): Chainable<any>
        OpenProtectedPage(path: any): Chainable<any>
  }
}