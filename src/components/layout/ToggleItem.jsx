export default function ToggleItem({ label, value, onChange }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-700">
      <span>{label}</span>

      <div
        onClick={onChange}
        className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer ${
          value ? "bg-green-500" : "bg-gray-600"
        }`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full transform ${
            value ? "translate-x-6" : ""
          }`}
        />
      </div>
    </div>
  );
}