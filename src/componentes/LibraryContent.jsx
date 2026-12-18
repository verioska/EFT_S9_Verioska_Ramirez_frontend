import React from 'react';
import Icon from './Icon';
import BookCard from './BookCard';
import UserCard from './UserCard';

function Catalog({ catalog, genre, setGenre, loading, error }) {
  return (
    <>
      <div className="filter-row">
        <div>
          <h3>Todos los libros <span>{loading ? '...' : catalog.books.length}</span></h3>
          <p>Mostrando hasta 10 libros por género</p>
        </div>
        <label className="filter">
          <Icon name="search" size={17} />
          <span className="sr-only">Filtrar por género</span>
          <select value={genre} onChange={event => setGenre(event.target.value)}>
            <option value="">Todos los géneros</option>
            {catalog.genres.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {loading ? <p className="notice">Cargando libros...</p>
        : error ? <p className="notice error" role="alert">{error}</p>
        : catalog.books.length ? (
          <div className="book-grid">
            {catalog.books.map(book => <BookCard key={book.id} book={book} />)}
          </div>
        ) : <p className="notice">No hay libros para este género.</p>}
    </>
  );
}

function Readers({ users, loading, error }) {
  return (
    <>
      <div className="filter-row">
        <div>
          <h3>Lectores registrados <span>{loading ? '...' : users.length}</span></h3>
          <p>Detalle de préstamos y fechas de devolución</p>
        </div>
      </div>
      {loading ? <p className="notice">Cargando usuarios...</p>
        : error ? <p className="notice error" role="alert">{error}</p>
        : users.length ? (
          <div className="user-grid">
            {users.map(user => <UserCard key={user.id} user={user} />)}
          </div>
        ) : <p className="notice">No hay usuarios registrados.</p>}
    </>
  );
}

export default function LibraryContent({
  tab, setTab, genre, setGenre, catalog, users,
  loadingBooks, loadingUsers, bookError, userError
}) {
  const isCatalog = tab === 'catalog';
  return (
    <section id="contenido" className="content">
      <div className="section-top">
        <div>
          <div className="eyebrow"><span /> {isCatalog ? 'ENCUENTRA TU PRÓXIMA LECTURA' : 'NUESTRA COMUNIDAD'}</div>
          <h2>{isCatalog ? 'Explora el catálogo' : 'Usuarios y préstamos'}<span>.</span></h2>
          <p>{isCatalog ? 'Grandes historias esperando por ti.' : 'Consulta los libros que están leyendo nuestros usuarios.'}</p>
        </div>
        <div className="section-index">{isCatalog ? '01' : '02'} <span>/ 02</span></div>
      </div>
      <div className="tabs" role="tablist" aria-label="Secciones de la biblioteca">
        <button role="tab" aria-selected={isCatalog} onClick={() => setTab('catalog')}>
          <Icon name="book" size={18} /> Catálogo de libros
        </button>
        <button role="tab" aria-selected={!isCatalog} onClick={() => setTab('users')}>
          <Icon name="users" size={18} /> Usuarios y préstamos
        </button>
      </div>
      {isCatalog
        ? <Catalog catalog={catalog} genre={genre} setGenre={setGenre} loading={loadingBooks} error={bookError} />
        : <Readers users={users} loading={loadingUsers} error={userError} />}
    </section>
  );
}
