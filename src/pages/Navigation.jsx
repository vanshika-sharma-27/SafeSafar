import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navigation() {
  const locationState = useLocation();
  const navigate = useNavigate();

  const route = locationState.state;

  const [userLocation, setUserLocation] = useState(null);
  const [navStatus, setNavStatus] = useState("idle");

  // ❌ FIX: Handle refresh case
  useEffect(() => {
    if (!route) {
      navigate("/routes");
    }
  }, [route, navigate]);

  // 📍 Live location
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => console.log("Location denied"),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  if (!route) return null;

  // 🎨 Safety color
  const getColor = () => {
    if (route.safety === "High") return "text-green-400";
    if (route.safety === "Medium") return "text-yellow-400";
    return "text-red-400";
  };

  // 🚀 Start navigation
  const startNavigation = () => {
    setNavStatus("navigating");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white p-4">

      {/* HEADER */}
      <h1 className="text-xl font-bold mb-4">Live Navigation</h1>

      {/* ROUTE INFO */}
      <div className="bg-gray-800 p-4 rounded-xl shadow mb-4">
        <h2 className="font-bold text-lg">{route.name}</h2>
        <p className="text-sm text-gray-400">⏱ {route.time} min</p>
        <p className={`font-semibold ${getColor()}`}>
          {route.safety} Safety
        </p>
      </div>

      {/* MAP */}
      <div className="h-64 rounded-xl overflow-hidden mb-4">
        {userLocation ? (
          <iframe
            title="map"
            width="100%"
            height="100%"
            loading="lazy"
            src={`https://maps.google.com/maps?q=${userLocation.lat},${userLocation.lng}&z=15&output=embed`}
          ></iframe>
        ) : (
          <div className="bg-gray-700 h-full flex items-center justify-center text-sm text-gray-400">
            Fetching map...
          </div>
        )}
      </div>

      {/* STATUS */}
      <div className="mb-4 text-sm">
        Status:{" "}
        <span className="font-semibold">
          {navStatus === "idle" && "Ready"}
          {navStatus === "navigating" && "Navigating..."}
        </span>
      </div>

      {/* ACTION BUTTON */}
      {navStatus === "idle" ? (
        <button
          onClick={startNavigation}
          className="w-full bg-blue-600 py-3 rounded-lg font-semibold"
        >
          Start Navigation
        </button>
      ) : (
        <button
          onClick={() => setNavStatus("idle")}
          className="w-full bg-red-600 py-3 rounded-lg font-semibold"
        >
          Stop Navigation
        </button>
      )}

      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="mt-4 text-blue-400"
      >
        ← Back
      </button>
    </div>
  );
}