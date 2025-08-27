// File: ContactDetail.jsx
// Descrizione: mostra i dettagli di un singolo contatto
// JavaScript + JSX (non TypeScript). Tradotto in italiano e con commenti.

import { useParams, useNavigate } from "react-router-dom";
import user from "../images/user2.png";
import './ContactDetail.css';

/*
  Comportamento robusto per trovare il contatto:
   - prima prova a cercare per `id` (se i contatti hanno la proprietà id)
   - se non trova nulla, prova ad interpretare `:id` come indice nell'array
   - questo permette compatibilità sia con id univoci sia con l'uso degli indici
*/

function ContactDetail({ contacts = [] }) {
  const { id } = useParams(); // legge :id dall'URL (stringa)
  const navigate = useNavigate();

  // prova a trovare il contatto per id (se esiste la proprietà id)
  let contact = contacts.find((c) => String(c.id) === id);

  // se non esiste, prova a usare id come indice numerico
  if (!contact) {
    const index = Number(id);
    if (!Number.isNaN(index) && contacts[index]) {
      contact = contacts[index];
    }
  }

  // se ancora non trovato -> mostra messaggio
  if (!contact) {
    return (
      <main className="contact-detail-main">
        <div className="not-found">Contatto non trovato</div>
        <div className="center-actions">
          <button className="btn ghost" onClick={() => navigate('/')}>Torna alla lista</button>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-detail-main">
      <div className="card">
        <div className="image">
          <img src={user} alt={`Avatar di ${contact.name}`} />
        </div>
        <div className="content">
          <h2 className="name">{contact.name}</h2>
          <p className="email">{contact.email}</p>
        </div>
      </div>

      <div className="center-actions">
        <button className="btn primary" onClick={() => navigate('/')}>Torna alla lista</button>
      </div>
    </main>
  );
}

export default ContactDetail;

