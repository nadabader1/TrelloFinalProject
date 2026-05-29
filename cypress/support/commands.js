// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// Custom command to get elements by data-testid
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('findByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`)
})

Cypress.Commands.add('findAllByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`)
})

Cypress.Commands.add('loginToTrello', () => {
  cy.visit('/login')
  cy.wait(5000)

  cy.fixture('trelloUser').then((data) => {
    cy.get('body', { timeout: 30000 }).then(($body) => {
      if (
        $body.find('#username').length > 0 ||
        $body.find('input[name="username"]').length > 0 ||
        $body.find('input[type="email"]').length > 0
      ) {
        cy.get('#username, input[name="username"], input[type="email"]', {
          timeout: 30000,
        })
          .first()
          .type(data.email, { force: true })

        cy.get('#login-submit, button[type="submit"]', {
          timeout: 30000,
        })
          .first()
          .click({ force: true })

        cy.wait(4000)
      }
    })

    cy.get('body', { timeout: 30000 }).then(($body) => {
      if (
        $body.find('#password').length > 0 ||
        $body.find('input[name="password"]').length > 0 ||
        $body.find('input[type="password"]').length > 0
      ) {
        cy.get('#password, input[name="password"], input[type="password"]', {
          timeout: 30000,
        })
          .first()
          .type(data.password, { force: true })

        cy.get('#login-submit, button[type="submit"]', {
          timeout: 30000,
        })
          .first()
          .click({ force: true })

        cy.wait(8000)
      } else {
        cy.log('Password field not found, user may already be logged in')
      }
    })
  })
})