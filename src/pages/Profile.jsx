import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 🔹 LOAD FROM LOCAL STORAGE
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    address: "",
    emergencyNote: "",
  });

  const [contacts, setContacts] = useState([]);

  // 🔹 LOAD DATA ON START
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profile"));
    const savedContacts = JSON.parse(localStorage.getItem("contacts"));

    if (savedProfile) setProfile(savedProfile);
    if (savedContacts) setContacts(savedContacts);
  }, []);

  // 🔹 SAVE TO LOCAL STORAGE
  const handleSave = () => {
    if (!profile.phone) {
      alert("Phone number required for SOS system");
      return;
    }

    localStorage.setItem("profile", JSON.stringify(profile));
    localStorage.setItem("contacts", JSON.stringify(contacts));

    alert("Profile saved successfully");
  };

  // 🔹 INPUT HANDLER
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // 🔹 CONTACT HANDLERS
  const addContact = () => {
    const newContact = {
      id: Date.now(),
      name: "",
      phone: "",
    };
    setContacts([...contacts, newContact]);
  };

  const updateContact = (id, field, value) => {
    const updated = contacts.map((c) =>
      c.id === id ? { ...c, [field]: value } : c
    );
    setContacts(updated);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Profile</h1>
        <button onClick={() => navigate("/settings")} className="text-indigo-400">
          Settings
        </button>
      </div>

      {/* BASIC INFO */}
      <div className="bg-gray-900 p-4 rounded-xl mb-4">
        <h2 className="text-gray-400 text-sm mb-2">Basic Info</h2>

        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full mb-2 p-2 bg-black rounded outline-none"
        />

        <input
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Phone Number (Required)"
          className="w-full mb-2 p-2 bg-black rounded outline-none"
        />

        <input
          name="address"
          value={profile.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full mb-2 p-2 bg-black rounded outline-none"
        />

        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>

      {/* 🚨 EMERGENCY NOTE (REPLACED BLOOD GROUP) */}
      <div className="bg-gray-900 p-4 rounded-xl mb-4 border border-red-500">
        <h2 className="text-red-400 text-sm mb-2">Emergency Note</h2>

        <textarea
          name="emergencyNote"
          value={profile.emergencyNote}
          onChange={handleChange}
          placeholder="Write anything important (medical, instructions, etc.)"
          className="w-full p-2 bg-black rounded outline-none"
        />
      </div>

      {/* CONTACTS */}
      <div className="bg-gray-900 p-4 rounded-xl mb-4">
        <h2 className="text-gray-400 text-sm mb-2">Emergency Contacts</h2>

        {contacts.map((c) => (
          <div key={c.id} className="mb-3">
            <input
              value={c.name}
              onChange={(e) => updateContact(c.id, "name", e.target.value)}
              placeholder="Contact Name"
              className="w-full mb-1 p-2 bg-black rounded"
            />
            <input
              value={c.phone}
              onChange={(e) => updateContact(c.id, "phone", e.target.value)}
              placeholder="Phone"
              className="w-full mb-1 p-2 bg-black rounded"
            />
            <button
              onClick={() => deleteContact(c.id)}
              className="text-red-400 text-xs"
            >
              Delete
            </button>
          </div>
        ))}

        <button
          onClick={addContact}
          className="w-full bg-indigo-600 py-2 rounded-lg"
        >
          + Add Contact
        </button>
      </div>

      {/* SAVE BUTTON */}
      <button
        onClick={handleSave}
        className="w-full bg-green-600 py-3 rounded-lg mb-3"
      >
        Save Profile
      </button>

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        className="w-full bg-red-600 py-3 rounded-lg"
      >
        Logout
      </button>

    </div>
  );
}