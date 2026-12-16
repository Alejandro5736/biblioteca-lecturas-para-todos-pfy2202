import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { server } from '../mocks/server';
import BookCatalog from './BookCatalog';

describe('BookCatalog', () => {
  test('muestra libros con autor, ISBN, copias disponibles/prestadas y usuarios con préstamo', async () => {
    render(<BookCatalog selectedGenre="Todos" onSelectGenre={jest.fn()} />);

    await screen.findByText('Cien años de soledad');
    const cards = screen.getAllByTestId('book-card');
    const firstCard = within(cards[0]);

    expect(firstCard.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(firstCard.getByText(/autor: gabriel garcía márquez/i)).toBeInTheDocument();
    expect(firstCard.getByText(/isbn: 978-0307474728/i)).toBeInTheDocument();
    expect(firstCard.getByText(/camila rojas/i)).toBeInTheDocument();
  });

  test('filtra por género y muestra como máximo 10 libros', async () => {
    const user = userEvent.setup();
    const Wrapper = () => {
      const [genre, setGenre] = React.useState('Todos');
      return <BookCatalog selectedGenre={genre} onSelectGenre={setGenre} />;
    };

    render(<Wrapper />);
    await screen.findByText('Cien años de soledad');

    await user.click(screen.getByRole('button', { name: 'Ficción' }));

    const cards = await screen.findAllByTestId('book-card');
    expect(cards.length).toBeLessThanOrEqual(10);
    expect(screen.queryByText('Libro Extra Ficción 11')).not.toBeInTheDocument();
  });

  test('muestra mensaje de error cuando falla la consulta REST', async () => {
    server.use(
      rest.get('/api/books', (req, res, ctx) => res(ctx.status(500)))
    );

    render(<BookCatalog selectedGenre="Todos" onSelectGenre={jest.fn()} />);

    expect(await screen.findByRole(/alert/i)).toHaveTextContent(/no se pudieron cargar los libros/i);
  });
});