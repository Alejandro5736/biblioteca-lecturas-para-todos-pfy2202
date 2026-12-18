import React from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import BookCatalog from './components/BookCatalog';
import UserLoans from './components/UserLoans';
import './App.css';

function App() {
  const { pathname } = useLocation();
  const isLoans = pathname === '/loans';

  return (
    <div className="app-container bg-slate-50 text-slate-900">
      <header className="bg-emerald-950 text-white shadow">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Lecturas para Todos</h1>
            <p className="text-sm text-emerald-200">
              Consulta de catálogo, disponibilidad de copias y préstamos activos
            </p>
          </div>
          <nav aria-label="Navegación principal" className="flex gap-2">
            <Link
              to="/"
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                !isLoans
                  ? 'bg-white text-emerald-950'
                  : 'bg-emerald-900 text-white hover:bg-emerald-800'
              }`}
            >
              Catálogo de Libros
            </Link>
            <Link
              to="/loans"
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isLoans
                  ? 'bg-white text-emerald-950'
                  : 'bg-emerald-900 text-white hover:bg-emerald-800'
              }`}
            >
              Préstamos por Usuario
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Routes>
          <Route path="/" element={<BookCatalog />} />
          <Route path="/loans" element={<UserLoans />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;