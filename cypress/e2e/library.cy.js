describe('Biblioteca Lecturas para Todos - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('entra directo sin login y muestra el catálogo de libros', () => {
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.contains('Cien años de soledad').should('be.visible');
  });

  it('filtra por género Ficción mostrando máximo 10 libros', () => {
    cy.contains('button', 'Ficción').click();
    cy.get('[data-testid="book-card"]').should('have.length.at.most', 10);
    cy.contains('Libro Extra Ficción 11').should('not.exist');
  });

  it('muestra copias disponibles, prestadas y usuarios con préstamo en cada libro', () => {
    cy.contains('Cien años de soledad')
      .parents('[data-testid="book-card"]')
      .within(() => {
        cy.contains(/disponibles:/i).should('be.visible');
        cy.contains(/prestadas:/i).should('be.visible');
        cy.contains(/camila rojas/i).should('be.visible');
      });
  });

  it('navega a Préstamos por Usuario y muestra libros con fechas de préstamo y devolución', () => {
    cy.contains('button', 'Préstamos por Usuario').click();
    cy.contains('Usuarios y Libros Prestados').should('be.visible');
    cy.contains('Matías Soto').should('be.visible');
    cy.contains('2026-12-03').should('be.visible');
    cy.contains('2026-12-17').should('be.visible');
  });
});