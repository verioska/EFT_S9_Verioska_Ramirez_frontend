// Datos simulados compartidos por los endpoints REST y GraphQL.
export const users = [
  { id: 'u1', name: 'Camila Rojas', initials: 'CR' },
  { id: 'u2', name: 'Matías González', initials: 'MG' },
  { id: 'u3', name: 'Valentina Silva', initials: 'VS' },
  { id: 'u4', name: 'Javier Morales', initials: 'JM' }
];
export const books = [
  { id: 'b1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-0307474728', genre: 'Novela', copies: 5, color: 'terracotta', label: 'CIEN AÑOS\nDE SOLEDAD' },
  { id: 'b2', title: 'La casa de los espíritus', author: 'Isabel Allende', isbn: '978-8401352836', genre: 'Novela', copies: 4, color: 'plum', label: 'LA CASA\nDE LOS\nESPÍRITUS' },
  { id: 'b3', title: 'El principito', author: 'Antoine de Saint-Exupéry', isbn: '978-0156013925', genre: 'Fantasía', copies: 6, color: 'blue', label: 'EL\nPRINCIPITO' },
  { id: 'b4', title: 'El nombre del viento', author: 'Patrick Rothfuss', isbn: '978-8401352348', genre: 'Fantasía', copies: 3, color: 'forest', label: 'EL NOMBRE\nDEL VIENTO' },
  { id: 'b5', title: 'Veinte poemas de amor', author: 'Pablo Neruda', isbn: '978-8432248244', genre: 'Poesía', copies: 3, color: 'ochre', label: 'VEINTE\nPOEMAS\nDE AMOR' },
  { id: 'b6', title: 'La tregua', author: 'Mario Benedetti', isbn: '978-8420412146', genre: 'Novela', copies: 2, color: 'sage', label: 'LA\nTREGUA' },
  { id: 'b7', title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '978-0553380163', genre: 'Ciencia', copies: 2, color: 'navy', label: 'BREVE HISTORIA\nDEL TIEMPO' },
  { id: 'b8', title: 'El infinito en un junco', author: 'Irene Vallejo', isbn: '978-8417860790', genre: 'Ensayo', copies: 3, color: 'rose', label: 'EL INFINITO\nEN UN JUNCO' }
];
export const loans = [
  { id: 'l1', userId: 'u1', bookId: 'b1', loanDate: '2026-11-25', returnDate: '2026-12-25' },
  { id: 'l2', userId: 'u2', bookId: 'b1', loanDate: '2026-12-01', returnDate: '2026-12-30' },
  { id: 'l3', userId: 'u3', bookId: 'b2', loanDate: '2026-12-03', returnDate: '2027-01-03' },
  { id: 'l4', userId: 'u1', bookId: 'b3', loanDate: '2026-12-08', returnDate: '2027-01-08' },
  { id: 'l5', userId: 'u4', bookId: 'b5', loanDate: '2026-12-10', returnDate: '2027-01-10' },
  { id: 'l6', userId: 'u2', bookId: 'b6', loanDate: '2026-12-12', returnDate: '2027-01-12' }
];
export const enrichedBooks = () => books.map(book => {
  const bookLoans = loans.filter(loan => loan.bookId === book.id).map(loan => ({ ...loan, user: users.find(user => user.id === loan.userId) }));
  return { ...book, borrowed: bookLoans.length, available: book.copies - bookLoans.length, loans: bookLoans };
});
export const enrichedUsers = () => users.map(user => ({ ...user, loans: loans.filter(loan => loan.userId === user.id).map(loan => ({ ...loan, book: books.find(book => book.id === loan.bookId) })) }));
