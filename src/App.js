import React, { useState } from 'react';
import BookCatalog from './components/BookCatalog';
import UserLoans from './components/UserLoans';

function App() {
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedGenre, setSelectedGenre] = useState('Todos');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-emerald-900 text-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Lecturas para Todos</h1>
            <p className="text-sm text-emerald-200">
              Consulta de catálogo, disponibilidad de copias y préstamos activos
            </p>
          </div>

          <nav aria-label="Secciones principales" className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                activeTab === 'catalog'
                  ? 'bg-white text-emerald-950'
                  : 'bg-emerald-800 text-white hover:bg-emerald-700'
              }`}
            >
              Catálogo de Libros
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('loans')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                activeTab === 'loans'
                  ? 'bg-white text-emerald-950'
                  : 'bg-emerald-800 text-white hover:bg-emerald-700'
              }`}
            >
              Préstamos por Usuario
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'catalog' ? (
          <BookCatalog selectedGenre={selectedGenre} onSelectGenre={setSelectedGenre} />
        ) : (
          <UserLoans />
        )}
      </main>
    </div>
  );
}

export default App;