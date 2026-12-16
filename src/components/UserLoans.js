import React, { useEffect, useState } from 'react';

const GET_USERS_WITH_LOANS_QUERY = `
  query GetUsersWithLoans {
    usersWithLoans {
      id
      name
      loans {
        loanId
        title
        author
        isbn
        loanDate
        returnDate
      }
    }
  }
`;

function UserLoans() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetch('/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: GET_USERS_WITH_LOANS_QUERY })
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('No se pudieron cargar los préstamos de usuarios.');
        }
        return res.json();
      })
      .then((result) => {
        if (!active) return;
        if (result.errors && result.errors.length > 0) {
          setError(result.errors[0].message || 'Error en la consulta GraphQL.');
          setLoading(false);
          return;
        }
        setUsers(result.data?.usersWithLoans || []);
        setLoading(false);
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Error al consultar usuarios.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <p className="text-slate-600 bg-white p-6 rounded-xl border border-slate-200">
        Cargando préstamos de usuarios...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-red-700 bg-red-50 p-4 rounded-xl border border-red-200">
        {error}
      </p>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-900">Usuarios y Libros Prestados</h2>
      <div className="space-y-4">
        {users.map((user) => (
          <article
            key={user.id}
            className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3"
          >
            <h3 className="text-lg font-semibold text-emerald-800">{user.name}</h3>
            {user.loans && user.loans.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-600">
                      <th className="py-2 pr-4">Título</th>
                      <th className="py-2 pr-4">Autor</th>
                      <th className="py-2 pr-4">ISBN</th>
                      <th className="py-2 pr-4">Fecha préstamo</th>
                      <th className="py-2">Fecha devolución</th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.loans.map((loan) => (
                      <tr key={loan.loanId} className="border-b border-slate-100 last:border-0">
                        <td className="py-2 pr-4 font-medium text-slate-900">{loan.title}</td>
                        <td className="py-2 pr-4 text-slate-700">{loan.author}</td>
                        <td className="py-2 pr-4 text-slate-600">{loan.isbn}</td>
                        <td className="py-2 pr-4 text-slate-700">{loan.loanDate}</td>
                        <td className="py-2 text-slate-700">{loan.returnDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Este usuario no tiene libros prestados.</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default UserLoans;