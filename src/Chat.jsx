export default function Chat({ contact, onClick, text, onTextChange }) {
  return (
    <section className="w-full md:w-2/3 p-4 flex flex-col justify-between h-[calc(100%-0.5rem)] md:h-full">
     
      <div className="mb-2 text-xl font-semibold">
        Chat with {contact.name}
      </div>

     
      <textarea
        value={text}
        placeholder={'Type your message to ' + contact.name}
        onChange={(e) => onTextChange(contact.id, e.target.value)}
        className="w-full flex-1 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 overflow-y-auto"
       
      />

      <button
        onClick={onClick}
        className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md self-end"
      >
        Send
      </button>
    </section>
  );
}
