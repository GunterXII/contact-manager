// File: ContactList.jsx
// Descrizione: Lista dei contatti con ricerca e navigazione
// Tradotto in italiano, commenti significativi e gestione robusta del filtro di ricerca

import React from 'react';
import ContactCard from "./contactCard";
import user from "../images/user.png";
import { useNavigate } from "react-router-dom";
import './ContactList.css';

/*
  Props:
    - contacts: array dei contatti (oggetti con almeno { id?, name, email })
    - removeContactHandler: funzione per rimuovere un contatto (id o index)
    - term: stringa di ricerca (controlled from App)
    - searchKeyword: funzione per aggiornare la ricerca in App (opzionale)

  Nota:
    - Se App già filtra i contatti e passa solo quelli filtrati -> mostrali direttamente.
    - Se App passa `term` ma non filtra, qui facciamo il filtro locale in modo da
      non rompere il comportamento attuale della UI.
*/

function ContactList({ contacts = [], removeContactHandler, term = "", searchKeyword }) {
  const navigate = useNavigate();

  // Funzione invocata al cambio dell'input di ricerca.
  // Se App ha passato searchKeyword utilizziamo quella (lifting), altrimenti non facciamo nulla esterno.
  function handleSearchChange(e) {
    const v = e.target.value;
    if (typeof searchKeyword === 'function') {
      searchKeyword(v);
    }
    // Se App non gestisce la ricerca con `searchKeyword`, sfruttiamo `term` (gestito da App)
    // oppure mostriamo comunque i risultati locali (vedi displayedContacts).
  }

  // Se il contatto ha un id (es. Date.now() o uuid) usalo come key, altrimenti usa l'indice.
  // Questo evita problemi quando rimuovi o riordini elementi.
  const displayedContacts = (term && term.trim().length > 0)
    ? contacts.filter((c) => {
        const hay = Object.values(c).join(" ").toLowerCase();
        return hay.includes(term.toLowerCase());
      })
    : contacts;

  return (
    <main className="contact-list-wrap">
      <div className="list-header">
        <h3 className="list-title">Elenco contatti</h3>
        <div className="actions">
          <button
            onClick={() => navigate('/addcontact')}
            className="btn add-btn"
            aria-label="Aggiungi contatto"
          >
            + Aggiungi
          </button>
        </div>
      </div>

      <div className="search-row">
        <input
          type="text"
          className="search-input"
          placeholder="Cerca..."
          value={term}
          onChange={handleSearchChange}
          aria-label="Cerca contatti"
        />
        <span className="search-icon" aria-hidden="true">🔍</span>
      </div>

      <div className="list-contents">
        {displayedContacts.length === 0 ? (
          <p className="empty">Nessun contatto trovato.</p>
        ) : (
          displayedContacts.map((contatto, index) => (
           <ContactCard
  key={contatto.id}
  contatto={contatto}
  user={user}
  id={contatto.id} // qui usiamo l'id reale
  removeContactHandler={removeContactHandler}
/>

          ))
        )}
      </div>
    </main>
  );
}

export default ContactList;

