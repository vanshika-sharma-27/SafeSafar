export default function EmergencyContact({ name, phone }) {
  return (
    <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow mb-2">
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-600">{phone}</p>
      </div>

      <a
        href={`tel:${phone}`}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Call
      </a>
    </div>
  );
}