import React from 'react';
import Icon from './Icon';
export default function Header({
  tab,
  setTab
}) {
  return <header className="header"><div className="header-inner"><a className="brand" href="#inicio"><span className="brand-icon"><Icon name="book" size={21} /></span><span>lecturas<span className="brand-dot">.</span><small>PARA TODOS</small></span></a><nav aria-label="Navegación principal"><button className={tab === 'catalog' ? 'nav-active' : ''} onClick={() => setTab('catalog')}>Catálogo</button><button className={tab === 'users' ? 'nav-active' : ''} onClick={() => setTab('users')}>Usuarios y préstamos</button></nav><div className="header-label"><span /> BIBLIOTECA DIGITAL</div></div></header>;
}
