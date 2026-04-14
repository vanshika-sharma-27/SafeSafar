import { useEffect, useState, useRef } from "react";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function SOS() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("Safe");
  const [loading, setLoading] = useState(true);
  const [unsafe, setUnsafe] = useState(false);

  const holdTimer = useRef(null);

  const contacts = [
    { id: 1, name: "Police", phone: "100" },
    { id: 2, name: "Mom", phone: "9876543210" },
    { id: 3, name: "Friend", phone: "9123456780" },
  ];

  // 📍 LIVE LOCATION TRACKING
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };

        setLocation(coords);
        setLoading(false);

        // 🚨 UNSAFE ZONE MOCK
        if (coords.lat < 28) {
          setUnsafe(true);
          setStatus("⚠ Unsafe Area");
        } else {
          setUnsafe(false);
          setStatus("Safe");
        }
      },
      () => {
        setLoading(false);
        alert("Location permission denied");
      },
      { enableHighAccuracy: true }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
      clearTimeout(holdTimer.current);
    };
  }, []);

  // 🚨 SOS TRIGGER
  const triggerSOS = () => {
    if (!location) {
      alert("Location not ready");
      return;
    }

    setStatus("Sending Alert...");

    const { lat, lng } = location;
    const message = `🚨 EMERGENCY!\nLocation: https://maps.google.com/?q=${lat},${lng}`;

    try {
      // 📞 Call police
      window.location.href = `tel:${contacts[0].phone}`;

      // 📩 SMS fallback
      setTimeout(() => {
        window.location.href = `sms:${contacts[1].phone}?body=${encodeURIComponent(message)}`;
      }, 1500);

      setStatus("Alert Sent ✅");
    } catch {
      setStatus("Failed ❌");
    }
  };

  // ⏱ HOLD LOGIC
  const handlePressStart = () => {
    holdTimer.current = setTimeout(triggerSOS, 2000);
  };

  const handlePressEnd = () => {
    clearTimeout(holdTimer.current);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#0F172A] text-white flex flex-col justify-between p-4">

      {/* HEADER */}
      <div className="text-center mt-4">
        <h1 className="text-2xl font-bold text-red-500">EMERGENCY</h1>
        <p className="text-sm text-gray-400">{status}</p>
      </div>

      {/* 🔴 SOS BUTTON */}
      <div className="flex justify-center">
        <button
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          className="w-32 h-32 rounded-full bg-red-600 text-2xl font-bold shadow-[0_0_40px_rgba(255,0,0,0.6)] active:scale-95 transition"
        >
          SOS
        </button>
      </div>

      {/* QUICK ACTIONS */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => (window.location.href = "tel:100")}
          className="bg-green-600 p-3 rounded-xl"
        >
          <FaPhone />
        </button>

        <button className="bg-blue-600 p-3 rounded-xl">
          <FaMapMarkerAlt />
        </button>
      </div>

      {/* LOCATION CARD */}
      <div className="bg-[#0B1220] p-4 rounded-xl shadow">
        <h2 className="text-sm text-gray-400">Live Location</h2>

        {loading ? (
          <p className="text-xs text-gray-500">Fetching...</p>
        ) : location ? (
          <p className="text-xs mt-1">
            {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
          </p>
        ) : (
          <p className="text-xs text-red-400">Unavailable</p>
        )}
      </div>

      {/* CONTACTS */}
      <div className="bg-[#0B1220] p-4 rounded-xl shadow">
        <h2 className="text-sm text-gray-400 mb-2">Emergency Contacts</h2>

        {contacts.map((c) => (
          <div key={c.id} className="flex justify-between mb-2">
            <p>{c.name}</p>
            <button
              onClick={() => (window.location.href = `tel:${c.phone}`)}
              className="bg-red-500 px-3 py-1 rounded text-sm"
            >
              Call
            </button>
          </div>
        ))}
      </div>

      {/* 🚨 UNSAFE ALERT */}
      {unsafe && (
        <div className="bg-red-700 p-3 rounded-xl text-center">
          🚨 Unsafe Zone Detected!
        </div>
      )}
    </div>
  );
}