before(() => {
    cy.DefaultVisit();
});

it('Testando o usuario padrao', () => {
   cy.get('#user-name').type(Cypress.env('standard'))
     
   cy.get('#password').type(Cypress.env('password'))
   
   cy.get('#login-button')
   .click()

   cy.url().should('include', '/inventory.html')

   cy.get('.title').should('be.visible').and('contain', 'Products');

});

it('Testando o usuario bloqueado no sistema', () => {
   
    cy.get('#user-name').type(Cypress.env('locked'))

    cy.get('#password').type(Cypress.env('password'))

});

