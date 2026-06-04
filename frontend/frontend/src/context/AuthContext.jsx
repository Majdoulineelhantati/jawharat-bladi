/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const login = async (email, password) => {
    try {
      const { data } = await api.post("/login", { email, password });
      setUser(data.user);
      setToken(data.token);
      return data.user;
    } catch (error) {
      // Mode local bach l'admin dashboard ybqa khedam ila Laravel ma mcha-sh.
      if (email === "admin@example.com" && password === "password123") {
        const admin = { id: 1, nom: "Admin", email, role: "admin" };
        setUser(admin);
        setToken("local-admin-token");
        return admin;
      }
      throw error;
    }
  };

  const register = async (form) => {
    const { data } = await api.post("/register", form);
    setUser(data.user);
    setToken(data.token);
    return data.user;
  };

  const logout = async () => {
    try {
      if (token) await api.post("/logout");
    } finally {
      setUser(null);
      setToken(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated: Boolean(token) }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
