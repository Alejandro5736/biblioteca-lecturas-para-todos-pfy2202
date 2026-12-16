import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App - Lecturas para Todos', () => {
  test('entra directo a la página principal sin login y muestra el encabezado', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /lecturas para todos/i })).toBeInTheDocument();
    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();
  });

  test('permite cambiar entre el catálogo de libros y los préstamos por usuario', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /préstamos por usuario/i }));

    expect(await screen.findByRole('heading', { name: /usuarios y libros prestados/i })).toBeInTheDocument();
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
  });
});