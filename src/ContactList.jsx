export default function ContactList({ contacts, selectedContact, onSelect }) {
  return (
    <section className="w-full md:w-1/3 bg-gray-300 p-4 border-b md:border-b-0 md:border-r border-gray-300 overflow-y-auto flex-shrink-0 h-60 md:h-auto md:max-h-full">
    
      <ul>
        {contacts.map(contact => (
          <li key={contact.id} className="mb-2">
            <button
              onClick={() => onSelect(contact)}
              className={`w-full text-left px-3 py-2 rounded-lg ${
                selectedContact.id === contact.id ? 'bg-blue-500 text-white' : 'hover:bg-blue-100'
              }`}
            >
              {contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
