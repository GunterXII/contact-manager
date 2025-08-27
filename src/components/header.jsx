// File: Header.jsx
// Descrizione: Intestazione dell'app (React, JavaScript)
// Tradotto in italiano e commentato. Contiene link di navigazione usando react-router-dom.

import React from "react";
import { Link } from "react-router-dom";
import './Header.css';

/*
  Header
  - Usa <Link> di react-router-dom per navigazione interna (evita ricaricamenti della pagina)
  - Fornisce un logo/testo che porta alla root e un link per aggiungere un contatto
  - Accessibilità: i link sono semanticamente corretti e hanno focus visibile
*/
function Header() {
  return (
    <header className="app-header" role="banner">
      <div className="header-inner">
        {/* Logo / titolo cliccabile */}
        <h1 className="logo">
          <Link to="/" className="logo-link">Gestore Contatti</Link>
        </h1>

        {/* Nav semplice: Lista e Aggiungi */}
        <nav className="main-nav" aria-label="Navigazione principale">
          <Link to="/" className="nav-link">Lista</Link>
          <Link to="/addcontact" className="nav-link nav-cta">Aggiungi</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

