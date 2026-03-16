Cypress.Commands.add('DefaultVisit', () => {
   cy.visit('https://www.saucedemo.com/');
   cy.title()
   .should('eq', 'Swag Labs')
  });