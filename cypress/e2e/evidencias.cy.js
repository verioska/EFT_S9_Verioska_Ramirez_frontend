it('captura las vistas de la biblioteca', () => {
  cy.viewport(1440, 900);
  cy.visit('/');
  cy.contains('Cien años de soledad');
  cy.screenshot('01-inicio', { capture: 'viewport' });
  cy.get('#contenido').scrollIntoView();
  cy.screenshot('02-catalogo', { capture: 'viewport' });
  cy.get('select').select('Fantasía');
  cy.contains('El principito');
  cy.screenshot('03-filtro', { capture: 'viewport' });
  cy.contains('[role=tab]', 'Usuarios y préstamos').click();
  cy.contains('25/11/2026');
  cy.screenshot('04-prestamos', { capture: 'viewport' });
});
