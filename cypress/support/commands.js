Cypress.Commands.add('openSearch', () => {
  cy.get('.site-header-primary-section-right .ast-builder-layout-element')
    .find('a')
    .first()
    .click({ force: true });

  cy.get('#ast-seach-full-screen-form')
    
});

Cypress.Commands.add('searchFor', (term) => {
  cy.get('.search-field')
    .first()
    .type(`${term}{enter}`, { force: true });
});