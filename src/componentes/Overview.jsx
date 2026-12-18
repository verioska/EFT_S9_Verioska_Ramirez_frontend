import React from 'react';
import Icon from './Icon';
export default function Overview({
  loadingBooks,
  genre,
  bookError,
  catalog,
  loadingUsers,
  userError,
  users,
  totalLoans
}) {
  return <section className="overview"><div className="overview-inner"><div className="overview-intro"><span>UN VISTAZO A</span><strong>Nuestra biblioteca</strong></div><div className="stat"><span className="stat-icon"><Icon name="book" /></span><div><strong> {loadingBooks || genre || bookError ? '—' : catalog.books.length.toString().padStart(2, '0')}</strong><span>títulos en catálogo</span></div></div><div className="stat"><span className="stat-icon peach"><Icon name="users" /></span><div><strong>{loadingUsers || userError ? '—' : users.length.toString().padStart(2, '0')}</strong><span>lectores registrados</span></div></div><div className="stat"><span className="stat-icon lilac"><Icon name="layers" /></span><div><strong>{loadingUsers || userError ? '—' : totalLoans.toString().padStart(2, '0')}</strong><span>préstamos activos</span></div></div></div></section>;
}
