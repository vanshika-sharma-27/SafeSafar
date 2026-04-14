import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { FaShieldAlt, FaRoute, FaCog } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [userLocation, setUserLocation] = useState(null);

  // 📍 GET USER LOCATION
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => console.log(err),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 🚪 LOGOUT FIX
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="h-screen w-full relative bg-[#0F172A] text-white overflow-hidden">

      {/* 🔷 HEADER */}
      <div className="absolute top-0 left-0 right-0 p-2 bg-gray-900 backdrop-blur-md z-10 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold flex items-center gap-2">
            <FaShieldAlt /> SecureWay
          </h1>
          <p className="text-xs text-gray-300">{user?.email}</p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/settings")}>
            <FaCog size={22} />
          </button>

          <button onClick={handleLogout}>
            <IoMdLogOut size={22} />
          </button>
        </div>
      </div>

      {/* 🔍 SEARCH */}
      <div className="absolute top-16 left-0 right-0 px-0 z-10">
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          type="text"
          placeholder="Search destination..."
          className="w-full p-3 rounded-xl bg-gray-900 text-white outline-none"
        />
      </div>

      {/* 🗺 MAP (ONLY ONE) */}
      <div className="h-full w-full">
        {userLocation ? (
          <iframe
            title="map"
            
            width="100%"
            height="68%"
            loading="lazy"
            src={`https://maps.google.com/maps?q=${userLocation.lat},${userLocation.lng}&z=15&output=embed`}
          ></iframe>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            Fetching location...
          </div>
        )}
      </div>

      {/* 📊 INFO CARD */}
      <div className="absolute bottom-24 left-3 right-3 bg-black/70 p-4 rounded-2xl backdrop-blur-md shadow-lg">
        <p className="text-sm">
          📍 {destination || "No destination selected"}
        </p>

        <p className="mt-2 text-sm text-green-400">
          Safe Area
        </p>

        <button
          onClick={() => navigate("/routes", { state: { destination } })}
          className="mt-3 w-full bg-indigo-600 py-2 rounded-xl flex items-center justify-center gap-2"
        >
          <FaRoute /> Start Navigation
        </button>
      </div>

      {/* 🔻 BOTTOM NAV */}
      <div className="absolute bottom-0 left-0 right-0 bg-black flex justify-around p-3 text-sm">

        <button onClick={() => navigate("/Home")}>Home</button>

        <button onClick={() => navigate("/safe-zones")}>
          Safety
        </button>

         <button onClick={() => navigate("/safety")}>
          SecureWay
        </button>

        {/* 🚨 SOS */}
        <button
          onClick={() => navigate("/sos")}
          className="bg-red-600 px-4 py-2 rounded-full font-bold"
        >
          SOS
        </button>

        <button onClick={() => navigate("/profile")}>
          Profile
        </button>

      </div>
    </div>
  );
}