export default function RouteCard({ route, onSelect }) {
  const getColor = () => {
    if (route.safety === "High") return "text-green-600";
    if (route.safety === "Medium") return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div
      onClick={() => onSelect(route)}
      className="bg-white p-4 rounded-xl shadow mb-3 cursor-pointer"
    >
      <h3 className="font-bold">{route.name}</h3>
      <p className="text-sm text-gray-600">{route.time}</p>
      <p className={`text-sm font-semibold ${getColor()}`}>
        {route.safety} Safety
      </p>
    </div>
  );
}