import { rest, graphql } from 'msw';

const BOOKS = [
  // Género: Ficción (12 libros para validar el límite máximo de 10 por género)
  { id: 'fic-1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-0307474728', genre: 'Ficción', totalCopies: 5, borrowedBy: [{ userId: 'u-1', userName: 'Camila Rojas', loanDate: '2026-12-01', returnDate: '2026-12-15' }] },
  { id: 'fic-2', title: '1984', author: 'George Orwell', isbn: '978-0451524935', genre: 'Ficción', totalCopies: 4, borrowedBy: [{ userId: 'u-2', userName: 'Matías Soto', loanDate: '2026-12-03', returnDate: '2026-12-17' }] },
  { id: 'fic-3', title: 'Rayuela', author: 'Julio Cortázar', isbn: '978-8420471891', genre: 'Ficción', totalCopies: 3, borrowedBy: [] },
  { id: 'fic-4', title: 'Fahrenheit 451', author: 'Ray Bradbury', isbn: '978-1451673319', genre: 'Ficción', totalCopies: 4, borrowedBy: [{ userId: 'u-3', userName: 'Valentina Pérez', loanDate: '2026-12-05', returnDate: '2026-12-19' }] },
  { id: 'fic-5', title: 'El túnel', author: 'Ernesto Sabato', isbn: '978-8432216442', genre: 'Ficción', totalCopies: 2, borrowedBy: [] },
  { id: 'fic-6', title: 'Pedro Páramo', author: 'Juan Rulfo', isbn: '978-8437604183', genre: 'Ficción', totalCopies: 3, borrowedBy: [] },
  { id: 'fic-7', title: 'Crónica de una muerte anunciada', author: 'Gabriel García Márquez', isbn: '978-1400034710', genre: 'Ficción', totalCopies: 4, borrowedBy: [] },
  { id: 'fic-8', title: 'La sombra del viento', author: 'Carlos Ruiz Zafón', isbn: '978-0143034902', genre: 'Ficción', totalCopies: 5, borrowedBy: [] },
  { id: 'fic-9', title: 'Don Quijote de la Mancha', author: 'Miguel de Cervantes', isbn: '978-8424116330', genre: 'Ficción', totalCopies: 3, borrowedBy: [] },
  { id: 'fic-10', title: 'El principito', author: 'Antoine de Saint-Exupéry', isbn: '978-0156012195', genre: 'Ficción', totalCopies: 6, borrowedBy: [] },
  { id: 'fic-11', title: 'Libro Extra Ficción 11', author: 'Autor Prueba', isbn: '978-0000000011', genre: 'Ficción', totalCopies: 2, borrowedBy: [] },
  { id: 'fic-12', title: 'Libro Extra Ficción 12', author: 'Autor Prueba', isbn: '978-0000000012', genre: 'Ficción', totalCopies: 2, borrowedBy: [] },

  // Género: Ciencia
  { id: 'cie-1', title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '978-0553380163', genre: 'Ciencia', totalCopies: 4, borrowedBy: [{ userId: 'u-1', userName: 'Camila Rojas', loanDate: '2026-12-04', returnDate: '2026-12-18' }] },
  { id: 'cie-2', title: 'Cosmos', author: 'Carl Sagan', isbn: '978-0345539434', genre: 'Ciencia', totalCopies: 3, borrowedBy: [] },

  // Género: Historia
  { id: 'his-1', title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', isbn: '978-0062316097', genre: 'Historia', totalCopies: 5, borrowedBy: [{ userId: 'u-2', userName: 'Matías Soto', loanDate: '2026-12-02', returnDate: '2026-12-16' }] }
];

const USER_LOANS = [
  {
    id: 'u-1',
    name: 'Camila Rojas',
    loans: [
      { loanId: 'l-1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-0307474728', loanDate: '2026-12-01', returnDate: '2026-12-15' },
      { loanId: 'l-2', title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '978-0553380163', loanDate: '2026-12-04', returnDate: '2026-12-18' }
    ]
  },
  {
    id: 'u-2',
    name: 'Matías Soto',
    loans: [
      { loanId: 'l-3', title: '1984', author: 'George Orwell', isbn: '978-0451524935', loanDate: '2026-12-03', returnDate: '2026-12-17' },
      { loanId: 'l-4', title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', isbn: '978-0062316097', loanDate: '2026-12-02', returnDate: '2026-12-16' }
    ]
  },
  {
    id: 'u-3',
    name: 'Valentina Pérez',
    loans: [
      { loanId: 'l-5', title: 'Fahrenheit 451', author: 'Ray Bradbury', isbn: '978-1451673319', loanDate: '2026-12-05', returnDate: '2026-12-19' }
    ]
  }
];

export const handlers = [
  rest.get('/api/books', (req, res, ctx) => {
    const genre = req.url.searchParams.get('genre');
    const filtered = genre && genre !== 'Todos'
      ? BOOKS.filter((book) => book.genre === genre)
      : BOOKS;

    // Máximo 10 libros por género cuando se filtra por un género específico
    const limited = genre && genre !== 'Todos'
      ? filtered.slice(0, 10)
      : filtered;

    const formatted = limited.map((book) => ({
      ...book,
      borrowedCount: book.borrowedBy.length,
      availableCount: Math.max(book.totalCopies - book.borrowedBy.length, 0)
    }));

    return res(ctx.status(200), ctx.json(formatted));
  }),

  graphql.query('GetUsersWithLoans', (req, res, ctx) => {
    return res(
      ctx.data({
        usersWithLoans: USER_LOANS
      })
    );
  })
];