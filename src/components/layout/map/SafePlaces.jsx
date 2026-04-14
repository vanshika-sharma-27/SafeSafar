export default function SafePlaces({ places }) {
  return (
    <div className="p-3">
      <h2 className="font-bold mb-2">Nearby Safe Places</h2>

      {places.map((place, i) => (
        <div key={i} className="border p-2 rounded mb-2">
          <p>{place.name}</p>
          <p className="text-sm text-gray-500">{place.type}</p>
        </div>
      ))}
    </div>
  );
}