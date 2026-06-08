import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("smartspend_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const saved = localStorage.getItem("smartspend_user");
      if (saved) {
        try {
          const userData = await authService.me();
          setUser({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            avatar: userData.name?.[0]?.toUpperCase() || userData.email[0].toUpperCase(),
          });
        } catch (error) {
          localStorage.removeItem("smartspend_user");
          setUser(null);
        }
      }
      setInitializing(false);
    };
    checkAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      await authService.login(email, password);
      const userData = await authService.me();
      const user = {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        avatar: userData.name?.[0]?.toUpperCase() || userData.email[0].toUpperCase(),
      };
      setUser(user);
      localStorage.setItem("smartspend_user", JSON.stringify(user));
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.detail || "Invalid credentials" };
    }
  }, []);

  const signup = useCallback(async (name, email, password) => {
    setLoading(true);
    try {
      await authService.signup(name, email, password);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.detail || "Signup failed" };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setUser(null);
    localStorage.removeItem("smartspend_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, initializing }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
