import { useEffect, useState } from "react";

export default function LocationCard({ location: propLocation }) {
  const [location, setLocation] = useState(propLocation || null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setLocation(coords);
        setError("");
        setLoading(false);
      },
      (err) => {
        console.error(err);

        if (err.code === 1) {
          setError("Permission denied");
        } else if (err.code === 2) {
          setError("Position unavailable");
        } else {
          setError("Something went wrong");
        }

        setLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    if (!propLocation) {
      fetchLocation();
    }
  }, [propLocation]);

  const getMapLink = () => {
    if (!location) return "#";
    return `https://www.google.com/maps?q=${location.lat},${location.lng}`;
  };

  return (
    <div className="bg-cardBg p-4 rounded-xl space-y-3">

      <h2 className="font-semibold text-white">
        📍 Your Location
      </h2>

      {loading ? (
        <p className="text-gray-400 text-sm">Fetching location...</p>
      ) : location ? (
        <div className="text-sm text-gray-300 space-y-1">
          <p>Lat: {location.lat}</p>
          <p>Lng: {location.lng}</p>

          <a
            href={getMapLink()}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 underline"
          >
            Open in Maps
          </a>
        </div>
      ) : error ? (
        <p className="text-red-400 text-sm">{error}</p>
      ) : null}

      <button
        onClick={fetchLocation}
        className="w-full bg-blue-500 p-2 rounded text-white text-sm"
      >
        Refresh Location
      </button>

    </div>
  );
}