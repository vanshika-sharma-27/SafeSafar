import { useEffect, useState, useMemo } from "react";
import SafePlaceCard from "../components/SafePlaceCard";

export default function SafeZones() {
  const [userLocation, setUserLocation] = useState(null);
  const [filter, setFilter] = useState("All");

  // 📍 GET USER LOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        console.log("Location permission denied");
      }
    );
  }, []);

  // 📊 MOCK DATA (REPLACE WITH BACKEND LATER)
  const places = [
    { name: "City Hospital", type: "Hospital", distance: 1.2 },
    { name: "Police Station", type: "Police", distance: 0.8 },
    { name: "Metro Station", type: "Transport", distance: 0.5 },
    { name: "Women Help Center", type: "Safety", distance: 1.0 },
  ];

  // 🧠 FILTER + SORT LOGIC
  const filteredPlaces = useMemo(() => {
    let data = [...places];

    if (filter !== "All") {
      data = data.filter((p) => p.type === filter);
    }

    return data.sort((a, b) => a.distance - b.distance);
  }, [filter]);

  return (
    <div className="min-h-screen bg-black-900 p-4">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-4">
        Nearby Safe Zones
      </h1>

      {/* 📍 LOCATION STATUS */}
      <p className="text-sm text-gray-500 mb-3">
        {userLocation
          ? "Location detected"
          : "Fetching location..."}
      </p>

      {/* 🔍 FILTER BUTTONS */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {["All", "Hospital", "Police", "Transport", "Safety"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
              filter === type
                ? "bg-blue-600 text-white"
                : "bg-blue border"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* 📋 LIST */}
      <div className="space-y-3">
        {filteredPlaces.length > 0 ? (
          filteredPlaces.map((place, index) => (
            <SafePlaceCard
              key={index}
              place={{
                ...place,
                distance: `${place.distance} km`,
              }}
            />
          ))
        ) : (
          <p className="text-black-500 text-center mt-10">
            No places found
          </p>
        )}
      </div>

    </div>
  );
}