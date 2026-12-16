import React, { useEffect, useState } from 'react';

const GENRES = ['Todos', 'Ficción', 'Ciencia', 'Historia'];

function BookCatalog({ selectedGenre, onSelectGenre }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const query = selectedGenre && selectedGenre !== 'Todos'
      ? `?genre=${encodeURIComponent(selectedGenre)}`
      : '';

    fetch(`/api/books${query}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudieron cargar los libros.');
        }
        return response.json();
      })
      .then((data) => {
        if (active) {
          const capped = selectedGenre !== 'Todos' ? data.slice(0, 10) : data;
          setBooks(capped);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Error al consultar libros.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedGenre]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
          {GENRES.map((genre) => {
            const isSelected = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => onSelectGenre(genre)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isSelected
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-slate-500">
          {selectedGenre !== 'Todos' ? 'Máximo 10 libros por género' : 'Catálogo general'}
        </span>
      </div>

      {loading && (
        <p className="text-slate-600 bg-white p-6 rounded-xl border border-slate-200">
          Cargando libros disponibles...
        </p>
      )}

      {error && (
        <p role="alert" className="text-red-700 bg-red-50 p-4 rounded-xl border border-red-200">
          {error}
        </p>
      )}

      {!loading && !error && books.length === 0 && (
        <p className="text-slate-600 bg-white p-6 rounded-xl border border-slate-200">
          No hay libros disponibles para este género.
        </p>
      )}

      {!loading && !error && (
        <div data-testid="books-list" className="grid gap-4 md:grid-cols-2">
          {books.map((book) => (
            <article
              key={book.id}
              data-testid="book-card"
              className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{book.title}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {book.genre}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">Autor: {book.author}</p>
                <p className="text-xs text-slate-500 mt-0.5">ISBN: {book.isbn}</p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm pt-2 border-t border-slate-100">
                <span className="font-medium text-emerald-700">
                  Disponibles: {book.availableCount}
                </span>
                <span className="font-medium text-amber-700">
                  Prestadas: {book.borrowedCount}
                </span>
              </div>

              <div className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg">
                <p className="font-semibold mb-1">Usuarios con copia prestada:</p>
                {book.borrowedBy && book.borrowedBy.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {book.borrowedBy.map((borrower) => (
                      <li key={`${book.id}-${borrower.userId}`}>
                        {borrower.userName} (Devolución: {borrower.returnDate})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500">Sin copias prestadas actualmente.</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default BookCatalog;