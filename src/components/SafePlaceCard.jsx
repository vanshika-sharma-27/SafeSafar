export default function SafePlaceCard({ place }) {
  return (
    <div className="bg-black p-4 rounded-xl shadow mb-3">
      <h3 className="font-bold">{place.name}</h3>
      <p className="text-sm text-gray-600">{place.type}</p>
      <p className="text-sm">{place.distance}</p>
    </div>
  );
}