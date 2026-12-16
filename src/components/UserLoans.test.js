import React from 'react';
import { render, screen } from '@testing-library/react';
import { graphql } from 'msw';
import { server } from '../mocks/server';
import UserLoans from './UserLoans';

describe('UserLoans', () => {
  test('muestra usuarios y sus libros prestados con fechas de préstamo y devolución', async () => {
    render(<UserLoans />);

    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(await screen.findByText('Breve historia del tiempo')).toBeInTheDocument();
    expect(screen.getByText('2026-12-01')).toBeInTheDocument();
    expect(screen.getByText('2026-12-15')).toBeInTheDocument();
  });

  test('maneja errores de consulta GraphQL', async () => {
    server.use(
      graphql.query('GetUsersWithLoans', (req, res, ctx) =>
        res(ctx.errors([{ message: 'Fallo al consultar préstamos' }]))
      )
    );

    render(<UserLoans />);

    expect(await screen.findByRole(/alert/i)).toHaveTextContent(/fallo al consultar préstamos/i);
  });
});