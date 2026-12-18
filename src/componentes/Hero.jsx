import React from 'react';
import Icon from './Icon';
export default function Hero({
  setTab
}) {
  return <section className="hero"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><span /> UN ESPACIO PARA DESCUBRIR</div><h1>Una historia para <em>cada lector.</em></h1><p>Explora nuestra colección, descubre nuevas lecturas y consulta los préstamos de nuestra comunidad.</p><button className="hero-button" onClick={() => {
          setTab('catalog');
          document.getElementById('contenido')?.scrollIntoView({
            behavior: 'smooth'
          });
        }}>Explorar catálogo <Icon name="arrow" size={17} /></button></div><div className="hero-art" aria-hidden="true"><div className="art-sun" /><div className="art-book art-one"><span>HISTORIAS<br />QUE NOS<br />UNEN</span><b>✳</b></div><div className="art-book art-two"><span>UN MUNDO<br />ENTRE<br />PÁGINAS</span><b>✺</b></div><div className="art-sparkle">✳</div><div className="art-caption">LEE, IMAGINA, DESCUBRE</div></div></div></section>;
}
