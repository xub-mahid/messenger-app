import { useState } from 'react';
import Chat from './Chat.jsx';
import ContactList from './ContactList.jsx';

const contacts = [
  { id: 0, name: 'Elon Musk', email: 'taylor@mail.com' },
  { id: 1, name: 'Jeff Bezos', email: 'alice@mail.com' },
  { id: 2, name: 'Bill Gates', email: 'bob@mail.com' },
  { id: 3, name: 'Barack Obama', email: 'charlie@mail.com' },
  { id: 4, name: 'Malala Yousafzai', email: 'diana@mail.com' },
  { id: 5, name: 'Dr. Anthony Fauci', email: 'eva@mail.com' },
];

export default function Messenger() {
  const [to, setTo] = useState(contacts[0]);
  const [save, setSave] = useState({
    0: "",
    1: "",
    2: "",
    3: "",
    4: "",
    5: "",
  });

  function handleTextChange(contactId, text) {
    setSave(prev => ({ ...prev, [contactId]: text }));
  }

  function onhendleclick() {
    alert(`Message is sent to ${to.name}`);
    setSave(prev => ({ ...prev, [to.id]: "" }));
  }

  return (
    <div className="w-full h-screen bg-gray-100 flex justify-center items-center p-2">
     
      <div className="bg-white shadow-lg flex flex-col md:flex-row w-full max-w-4xl h-full md:h-[600px] rounded-lg overflow-hidden">
     
  
        <ContactList
          contacts={contacts}
          selectedContact={to}
          onSelect={contact => setTo(contact)}
        />


        <Chat
          contact={to}
          onClick={onhendleclick}
          text={save[to.id]}
          onTextChange={handleTextChange}
        />
      </div>
    </div>
  );
}
