describe('Pesquisa no Blog do Agi', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve buscar artigos com termo válido', () => {
    cy.openSearch();
    cy.searchFor('emprestimo');

    cy.get('article')
      .should('have.length.greaterThan', 0);
  });

  it('Deve buscar artigos com termo inexistente', () => {
    cy.openSearch();
    cy.searchFor('XxXsemresultadoXxX');

    cy.get('main article .entry-title a')
      .should('not.exist');
  });

  it('Deve abrir artigo retornado pela busca', () => {
    cy.openSearch();
    cy.searchFor('segurança');

    cy.get('.post-content')
      .first()
      .click();

    cy.url()
      .should('not.include', '?s=');

    cy.get('h1.entry-title')
      .should('be.visible');
  });

});