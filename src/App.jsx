import { Navigate, Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Home from "./pages/Home";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import RoutesPage from "./pages/Routes";
import Navigation from "./pages/Navigation";
import SOS from "./pages/SOS";
import Safety from "./pages/Safety";
import SafeZones from "./pages/SafeZones";

import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route path="/routes" element={<RoutesPage />} />
      <Route path="/navigation" element={<Navigation />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/safety" element={<Safety />} />
      <Route path="/safe-zones" element={<SafeZones />} />
      
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />

      
    </Routes>
  );
}

export default App;