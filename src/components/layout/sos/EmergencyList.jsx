export default function EmergencyList() {
  const emergencyData = [
    {
      type: "Police",
      icon: "🚓",
      contacts: [
        { name: "Nearby Police", phone: "100" },
      ],
    },
    {
      type: "Ambulance",
      icon: "🚑",
      contacts: [
        { name: "Ambulance Service", phone: "102" },
      ],
    },
    {
      type: "Women Safety",
      icon: "👩",
      contacts: [
        { name: "Women Helpline", phone: "1091" },
      ],
    },
  ];

  return (
    <div className="p-4 space-y-4">
      {emergencyData.map((section, index) => (
        <div
          key={index}
          className="bg-gray-900 text-white p-4 rounded-xl shadow"
        >
          {/* HEADER */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{section.icon}</span>
            <h2 className="font-semibold">{section.type}</h2>
          </div>

          {/* CONTACT LIST */}
          {section.contacts.map((c, i) => (
            <div
              key={i}
              className="flex justify-between items-center bg-gray-800 p-2 rounded mb-2"
            >
              <p className="text-sm">{c.name}</p>

              <a
                href={`tel:${c.phone}`}
                className="bg-red-500 px-3 py-1 rounded text-sm"
              >
                Call
              </a>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}