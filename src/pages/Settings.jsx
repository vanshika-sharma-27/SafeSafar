import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Section from "../components/layout/Section";
import ToggleItem from "../components/layout/ToggleItem";
import SelectItem from "../components/layout/SelectItem";
import ActionItem from "../components/layout/ActionItem";


export default function Settings() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [settings, setSettings] = useState({
    autoSOS: false,
    liveLocation: true,
    safeRoute: true,
    avoidUnsafe: true,
    sensitivity: "Medium",
    backgroundTracking: true,
    highAccuracy: false,
    sosAlerts: true,
    routeWarnings: true,
    tips: false,
    darkMode: true,
    sound: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("app_settings");
    if (saved) setSettings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("app_settings", JSON.stringify(settings));
  }, [settings]);

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const update = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-4">

      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* 👤 ACCOUNT */}
      <Section title="👤 Account">
        <div className="py-3 border-b border-gray-700 text-gray-400">
          Email: user@email.com
        </div>
        <ActionItem label="Logout" onClick={handleLogout} />
        <ActionItem label="Delete Account" danger />
      </Section>

      {/* 🚨 EMERGENCY */}
      <Section title="🚨 Emergency Settings">
        <ActionItem label="Manage Emergency Contacts" />
        <ToggleItem label="Auto SOS" value={settings.autoSOS} onChange={() => toggle("autoSOS")} />
        <ToggleItem label="Share Live Location" value={settings.liveLocation} onChange={() => toggle("liveLocation")} />
      </Section>

      {/* 🛡 SAFETY */}
      <Section title="🛡 Safety Preferences">
        <ToggleItem label="Safe Route Priority" value={settings.safeRoute} onChange={() => toggle("safeRoute")} />
        <ToggleItem label="Avoid Unsafe Zones" value={settings.avoidUnsafe} onChange={() => toggle("avoidUnsafe")} />
        <SelectItem
          label="Alert Sensitivity"
          value={settings.sensitivity}
          options={["Low", "Medium", "High"]}
          onChange={(val) => update("sensitivity", val)}
        />
      </Section>

      {/* 📍 LOCATION */}
      <Section title="📍 Location & Tracking">
        <ToggleItem label="Background Tracking" value={settings.backgroundTracking} onChange={() => toggle("backgroundTracking")} />
        <ToggleItem label="High Accuracy Mode" value={settings.highAccuracy} onChange={() => toggle("highAccuracy")} />
      </Section>

      {/* 🔔 NOTIFICATIONS */}
      <Section title="🔔 Notifications">
        <ToggleItem label="SOS Alerts" value={settings.sosAlerts} onChange={() => toggle("sosAlerts")} />
        <ToggleItem label="Route Warnings" value={settings.routeWarnings} onChange={() => toggle("routeWarnings")} />
        <ToggleItem label="Daily Safety Tips" value={settings.tips} onChange={() => toggle("tips")} />
      </Section>

      {/* 🎨 APP */}
      <Section title="🎨 App Preferences">
        <ToggleItem label="Dark Mode" value={settings.darkMode} onChange={() => toggle("darkMode")} />
        <ToggleItem label="Sound / Vibration" value={settings.sound} onChange={() => toggle("sound")} />
        <ActionItem label="Language (Coming Soon)" />
      </Section>

      {/* 📄 LEGAL */}
      <Section title="📄 Legal / Info">
        <ActionItem label="Privacy Policy" />
        <ActionItem label="Terms & Conditions" />
        <ActionItem label="About App" />
      </Section>

      

    </div>
  );
}
