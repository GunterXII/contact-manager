import '../App.css'
import Header from "./header.jsx"
import AddContact from "./addContact.jsx"
import ContactList from "./contactList.jsx"
import ContactDetail from "./contactDetail.jsx"
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function getInitialContacts() {
  const saved = localStorage.getItem('contacts');
  return saved ? JSON.parse(saved) : [];
}


function App() {
  const [contacts, setContacts] = useState(getInitialContacts);
  const [searchTerm, setSearchTerm] = useState('');
  const[searchResult, setSearchResult] = useState([]);
 function searchHandler(searchTerm) {
  setSearchTerm(searchTerm);
  if (searchTerm.length > 0) {
    const newContactList = contacts.filter(contact => {
      return Object.values(contact)
        .join(" ")
        .toLocaleLowerCase()
        .includes(searchTerm.toLocaleLowerCase());
    });
    setSearchResult(newContactList);
  } else {
    setSearchResult(contacts);
  }
}

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  function removeContact(id) {
  setContacts(prevContacts => prevContacts.filter(c => c.id !== id));
}


  return (   
    <BrowserRouter>
      <div className="ui container">
        <Header />
        <Routes>
          {/* default route */}
          <Route 
            path="/" 
            element={
              <ContactList 
                contacts={searchTerm.length<1?contacts:searchResult} 
                removeContactHandler={removeContact} 
                term= {searchTerm}
                searchKeyword={searchHandler} 
              />
            } 
          />
          <Route 
            path="/addcontact" 
            element={<AddContact contacts={contacts} setContacts={setContacts} />} 
          />
          {/* dettaglio di un contatto */}
         <Route path="/contatto/:id" element={<ContactDetail contacts={contacts} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
