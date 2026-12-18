import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import libraryReducer from './store/librarySlice';
import App from './App';

function renderApp(initialRoute = '/') {
  const testStore = configureStore({
    reducer: { library: libraryReducer }
  });

  return render(
    <Provider store={testStore}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe('App', () => {
  test('entra directo sin login y muestra el encabezado y catálogo', async () => {
    renderApp('/');

    expect(
      screen.getByRole('heading', { name: /lecturas para todos/i })
    ).toBeInTheDocument();
    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();
  });

  test('navega a Préstamos por Usuario usando React Router', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('link', { name: /préstamos por usuario/i }));

    expect(
      await screen.findByRole('heading', { name: /usuarios y libros prestados/i })
    ).toBeInTheDocument();
  });
});