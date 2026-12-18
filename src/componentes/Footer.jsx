import React from 'react';
import Icon from './Icon';
export default function Footer() {
  return <footer><div><a className="brand footer-brand" href="#inicio"><span className="brand-icon"><Icon name="book" size={20} /></span><span>lecturas<span className="brand-dot">.</span><small>PARA TODOS</small></span></a><p>Las buenas historias siempre encuentran a su lector.</p></div><span>HECHO PARA LOS AMANTES DE LOS LIBROS &nbsp; ✳</span></footer>;
}
