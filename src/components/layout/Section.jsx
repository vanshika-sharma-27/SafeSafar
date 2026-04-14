export default function Section({ title, children }) {
  return (
    <div className="mb-5 bg-[#121826] p-4 rounded-xl">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      {children}
    </div>
  );
}