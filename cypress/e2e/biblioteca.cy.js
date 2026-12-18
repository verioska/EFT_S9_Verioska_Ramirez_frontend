describe('Biblioteca Lecturas para Todos', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/books*').as('books');
    cy.intercept('POST', '/graphql').as('users');
    cy.visit('/');
    cy.wait(['@books', '@users']);
  });
  it('consulta el catálogo REST y filtra por género', () => {
    cy.contains('Una historia para').should('be.visible');
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('Camila Rojas').should('exist');
    cy.get('select').select('Fantasía');
    cy.wait('@books').its('response.statusCode').should('eq', 200);
    cy.contains('El principito').should('be.visible');
    cy.contains('Cien años de soledad').should('not.exist');
    cy.get('article.book-card').should('have.length.at.most', 10);
    cy.get('select').select('');
    cy.contains('Cien años de soledad').should('be.visible');
  });
  it('consulta préstamos mediante GraphQL con detalles y fechas', () => {
    cy.contains('[role=tab]', 'Usuarios y préstamos').click();
    cy.contains('article', 'Camila Rojas').within(() => {
      cy.contains('Cien años de soledad');
      cy.contains('Gabriel García Márquez');
      cy.contains('ISBN 978-0307474728');
      cy.contains('25/11/2026');
      cy.contains('25/12/2026');
    });
    cy.contains('[role=tab]', 'Catálogo de libros').click();
    cy.contains('Cien años de soledad').should('be.visible');
  });
  it('informa si los servicios no están disponibles', () => {
    cy.intercept('GET', '/api/books*', { statusCode: 500, body: {} }).as('failedBooks');
    cy.intercept('POST', '/graphql', { statusCode: 500, body: {} }).as('failedUsers');
    cy.visit('/');
    cy.wait(['@failedBooks', '@failedUsers']);
    cy.get('[role=alert]').should('contain', 'catálogo');
    cy.contains('[role=tab]', 'Usuarios y préstamos').click();
    cy.get('[role=alert]').should('contain', 'préstamos');
  });
});
