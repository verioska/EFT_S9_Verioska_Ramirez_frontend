import React from 'react';
import { formatDate } from '../api';
export default function UserCard({
  user
}) {
  return <article className="user-card"><div className="user-head"><span className="avatar">{user.initials}</span><div><h3>{user.name}</h3><p>{user.loans.length} {user.loans.length === 1 ? 'libro en préstamo' : 'libros en préstamo'}</p></div></div>
    {user.loans.length ? user.loans.map(loan => <div className="loan" key={loan.id}><div><h4>{loan.book.title}</h4><p>{loan.book.author} · ISBN {loan.book.isbn}</p></div><div className="loan-dates"><span>Préstamo <strong>{formatDate(loan.loanDate)}</strong></span><span>Devolución <strong>{formatDate(loan.returnDate)}</strong></span></div></div>) : <p className="empty-user">Sin préstamos actuales.</p>}
  </article>;
}
