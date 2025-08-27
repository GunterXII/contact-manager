// File: AddContact.jsx
// Descrizione: Componente React (JavaScript) per aggiungere un contatto.
// Tradotto in Italiano, commenti esplicativi e stile minimal incluso.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './addContact.css'; // stile minimal allegato

/*
  Componente AddContact (JavaScript puro)
  Props attese:
    - contacts: array dei contatti
    - setContacts: funzione per aggiornare i contatti

  Miglioramenti inclusi:
    - trim degli input
    - controllo duplicati basato sulla email (case-insensitive)
    - aggiunta di un id semplice con Date.now()
    - uso della forma funzionale di setContacts per essere sicuri dell'ultimo stato
    - redirect alla root dopo l'aggiunta
*/

function AddContact({ contacts, setContacts }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Gestore submit: valida, aggiunge contatto, svuota campi e naviga alla lista
  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      alert("Per favore compila tutti i campi");
      return;
    }

    // Evita duplicati in base alla email
    var alreadyExists = false;
    for (var i = 0; i < contacts.length; i++) {
      if (contacts[i].email.toLowerCase() === trimmedEmail.toLowerCase()) {
        alreadyExists = true;
        break;
      }
    }
    if (alreadyExists) {
      alert("Esiste già un contatto con questa email");
      return;
    }

    var newContact = {
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail
    };

    // Uso della forma funzionale per aggiornare lo state basato sul precedente
    setContacts(function(prev) {
      return prev.concat(newContact);
    });

    setName("");
    setEmail("");

    navigate("/");
  }

  return (
    <main className="add-contact">
      <h2 className="title">Aggiungi contatto</h2>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name" className="label">Nome</label>
        <input
          id="name"
          className="input"
          type="text"
          placeholder="Inserisci il nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Nome"
          required
        />

        <label htmlFor="email" className="label">Email</label>
        <input
          id="email"
          className="input"
          type="email"
          placeholder="Inserisci l'email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email"
          required
        />

        <div className="actions">
          <button type="submit" className="btn primary">Aggiungi</button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setName("");
              setEmail("");
            }}
          >
            Annulla
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddContact;

