import React, { useEffect, useState } from 'react';
import { getBooks, getUsers } from './api';
import Header from './componentes/Header';
import Hero from './componentes/Hero';
import Overview from './componentes/Overview';
import LibraryContent from './componentes/LibraryContent';
import Footer from './componentes/Footer';
export default function App() {
  const [tab, setTab] = useState('catalog');
  const [genre, setGenre] = useState('');
  const [catalog, setCatalog] = useState({
    books: [],
    genres: []
  });
  const [users, setUsers] = useState([]);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [bookError, setBookError] = useState('');
  const [userError, setUserError] = useState('');

  useEffect(() => {
    let active = true;
    setLoadingBooks(true);
    setBookError('');
    getBooks(genre).then(data => {
      if (active) setCatalog(data);
    }).catch(() => {
      if (active) setBookError('No pudimos cargar el catálogo. Verifica que el servidor esté funcionando.');
    }).finally(() => {
      if (active) setLoadingBooks(false);
    });
    return () => {
      active = false;
    };
  }, [genre]);

  useEffect(() => {
    let active = true;
    getUsers().then(data => {
      if (active) setUsers(data);
    }).catch(() => {
      if (active) setUserError('No pudimos cargar los préstamos. Verifica que el servidor esté funcionando.');
    }).finally(() => {
      if (active) setLoadingUsers(false);
    });
    return () => {
      active = false;
    };
  }, []);
  const totalLoans = users.reduce((total, user) => total + user.loans.length, 0);
  
  return <>
      <Header tab={tab} setTab={setTab} />
      <main id="inicio">
        <Hero setTab={setTab} />
        <Overview loadingBooks={loadingBooks} genre={genre} bookError={bookError} catalog={catalog} loadingUsers={loadingUsers} userError={userError} users={users} totalLoans={totalLoans} />
        <LibraryContent tab={tab} setTab={setTab} genre={genre} setGenre={setGenre} catalog={catalog} users={users} loadingBooks={loadingBooks} loadingUsers={loadingUsers} bookError={bookError} userError={userError} />
      </main>
      <Footer />
    </>;
}
