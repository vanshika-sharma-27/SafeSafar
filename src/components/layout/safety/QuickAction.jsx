export default function QuickAction({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-black text-white px-4 py-2 rounded"
    >
      {label}
    </button>
  );
}