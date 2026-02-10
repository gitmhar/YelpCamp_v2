import { createContext, useState, useEffect } from "react";
import api from "../api/api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await api.get("/check-auth");
        setCurrentUser(response.data.user);
      } catch (error) {
        setCurrentUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const logout = async () => {
    try {
      await api.post("/logout");
      setCurrentUser(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, setCurrentUser, logout, loading }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}
