import React from 'react';
export default function BookCard({
  book
}) {
  return <article className="book-card">
    <div className={`cover cover-${book.color}`}><span className="cover-mark">✳</span><span className="cover-title">{book.label}</span><span className="cover-author">{book.author}</span><span className="cover-line" /></div>
    <div className="book-body"><div className="book-meta"><span className="genre-tag">{book.genre}</span><span className={book.available ? 'availability' : 'availability unavailable'}><i /> {book.available ? 'Disponible' : 'Sin copias'}</span></div>
      <h3>{book.title}</h3><p className="author">{book.author}</p><p className="isbn">ISBN {book.isbn}</p>
      <div className="copies"><span><strong>{book.available}</strong> disponibles</span><span><strong>{book.borrowed}</strong> prestados</span></div>
      <div className="borrowers"><span>EN PRÉSTAMO A</span>{book.loans.length ? <p>{book.loans.map(loan => loan.user.name).join(', ')}</p> : <p className="muted">Sin préstamos actuales</p>}</div>
    </div>
  </article>;
}
