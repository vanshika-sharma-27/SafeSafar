import { useEffect, useRef } from "react";

export default function MapView({ location }) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!location) return;

    // Mock map (replace with Google Maps later)
    mapRef.current.innerHTML = `
      <div style="padding:20px;">
        📍 Latitude: ${location.lat} <br/>
        📍 Longitude: ${location.lng}
      </div>
    `;
  }, [location]);

  return (
    <div
      ref={mapRef}
      className="h-64 bg-gray-200 rounded-lg"
    />
  );
}