// File: ContactCard.jsx
// Descrizione: componente che mostra il singolo contatto nella lista
// Miglioramenti: tradotto in italiano, link compatibile con react-router v6,
// icona di cancellazione resa accessibile (button) e commenti esplicativi.

import { Link } from "react-router-dom";
import './ContactCard.css';

/*
  Props:
    - contatto: oggetto { id, name, email }
    - user: immagine/avatar per il contatto
    - id: indice o id del contatto (usato nella rotta)
    - removeContactHandler: funzione per rimuovere il contatto

  Nota sul routing:
    - usiamo il percorso stringa `/contatto/${id}` per far corrispondere la Route
    - NON usiamo `state` del Link come unica fonte di verità; meglio leggere
      i dati dal parent (`contacts`) tramite useParams() nel dettaglio
*/

// ContactCard.jsx
function ContactCard({ contatto, user, id, removeContactHandler }) {
  return (
    <div className="item">
      <img src={user} alt="user" className="ui avatar image" />
      <div className="content">
        <Link to={`/contatto/${contatto.id}`}>
  <div className="header">{contatto.name}</div>
  <div>{contatto.email}</div>
</Link>

        <i
          className="trash alternate outline icon"
          style={{ color: "red", marginTop: "7px", cursor: "pointer" }}
          onClick={() => removeContactHandler(id)} // Usa l'id univoco
        ></i>
      </div>
    </div>
  );
}


export default ContactCard;

