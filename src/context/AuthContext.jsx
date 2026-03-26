import { createContext, useContext, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (data) => {
    const res = await api.post("/auth/login", data);
    setUser(res.user);
    localStorage.setItem("token", res.token);
  };

  const signup = async (data) => {
    const res = await api.post("/auth/signup", data);
    setUser(res.user);
    localStorage.setItem("token", res.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// custom hook
export const useAuth = () => useContext(AuthContext);