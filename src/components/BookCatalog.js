import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedGenre } from '../store/librarySlice';

const GENRES = ['Todos', 'Ficción', 'Ciencia', 'Historia'];

function BookCatalog() {
  const dispatch = useDispatch();
  const selectedGenre = useSelector((state) => state.library.selectedGenre);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError('');

    const query =
      selectedGenre && selectedGenre !== 'Todos'
        ? `?genre=${encodeURIComponent(selectedGenre)}`
        : '';

    fetch(`/api/books${query}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al cargar libros');
        }
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.books)
            ? data.books
            : [];
        const limited =
          selectedGenre && selectedGenre !== 'Todos' ? list.slice(0, 10) : list;
        setBooks(limited);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setError('No se pudieron cargar los libros.');
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedGenre]);

  return (
    <section aria-label="Catálogo de libros">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
          {GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => dispatch(setSelectedGenre(genre))}
                aria-pressed={active}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-slate-500">
          {selectedGenre === 'Todos'
            ? 'Catálogo general'
            : 'Máximo 10 libros por género'}
        </span>
      </div>

      {loading && <p className="text-slate-600">Cargando catálogo de libros...</p>}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-red-700"
        >
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {books.map((book) => {
            const borrowers = Array.isArray(book.borrowedBy) ? book.borrowedBy : [];
            return (
              <article
                key={book.id}
                data-testid="book-card"
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{book.title}</h2>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                    {book.genre}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">Autor: {book.author}</p>
                <p className="text-sm text-slate-500">ISBN: {book.isbn}</p>

                <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium">
                  <span className="text-emerald-700">
                    Disponibles: {book.availableCopies}
                  </span>
                  <span className="text-amber-700">
                    Prestadas: {book.borrowedCopies}
                  </span>
                </div>

                <div className="mt-4 rounded-md bg-slate-50 p-3">
                  <p className="text-xs font-semibold text-slate-700">
                    Usuarios con copia prestada:
                  </p>
                  {borrowers.length === 0 ? (
                    <p className="mt-1 text-xs text-slate-500">
                      Sin copias prestadas actualmente.
                    </p>
                  ) : (
                    <ul className="mt-1 list-disc pl-5 text-xs text-slate-700">
                      {borrowers.map((borrower, idx) => (
                        <li key={`${book.id}-${borrower.userName}-${idx}`}>
                          {borrower.userName} (Devolución: {borrower.dueDate})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default BookCatalog;