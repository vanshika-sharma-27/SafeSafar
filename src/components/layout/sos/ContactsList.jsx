const contacts = [
  { name: "Police", number: "100" },
  { name: "Women Helpline", number: "1091" },
];

export default function ContactsList() {
  return (
    <div>
      {contacts.map((c, i) => (
        <div key={i} className="p-3 border rounded mb-2">
          <p>{c.name}</p>
          <a href={`tel:${c.number}`} className="text-blue-500">
            Call
          </a>
        </div>
      ))}
    </div>
  );
}