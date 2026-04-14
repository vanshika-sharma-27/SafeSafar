export default function SelectItem({ label, value, options, onChange }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-700">
      <span>{label}</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-800 text-white px-2 py-1 rounded"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}