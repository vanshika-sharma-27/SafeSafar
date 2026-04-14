export default function ActionItem({ label, onClick, danger }) {
  return (
    <div
      onClick={onClick}
      className={`py-3 border-b border-gray-700 cursor-pointer ${
        danger ? "text-red-500" : "text-white"
      }`}
    >
      {label}
    </div>
  );
}