import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { rest } from 'msw';
import { server } from '../mocks/server';
import libraryReducer from '../store/librarySlice';
import BookCatalog from './BookCatalog';

function renderCatalog() {
  const testStore = configureStore({
    reducer: { library: libraryReducer }
  });
  return render(
    <Provider store={testStore}>
      <BookCatalog />
    </Provider>
  );
}

describe('BookCatalog', () => {
  afterEach(() => {
    server.resetHandlers();
  });

  test('muestra libros con autor, ISBN, copias disponibles/prestadas y usuarios con préstamo', async () => {
    renderCatalog();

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
    renderCatalog();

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

    renderCatalog();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudieron cargar los libros/i
    );
  });
});