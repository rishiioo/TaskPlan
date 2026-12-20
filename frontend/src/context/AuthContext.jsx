// src/context/AuthContext.jsx
// Authentication context provider for managing user state, token, login, signup, and logout

import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // Load current user on initial mount if token exists
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await API.get("/auth/me");
          // Support both res.data.data and res.data.user
          const userData = res.data.data || res.data.user || res.data;
          setUser(userData);
        } catch (error) {
          console.error("Failed to authenticate user", error);
          logout();
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [token]);

  // Login function
  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    const { token: newToken, user: userData } = res.data;
    
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData || res.data.data);
    return res.data;
  };

  // Signup function
  const signup = async (username, email, password) => {
    const res = await API.post("/auth/signup", { username, email, password });
    const { token: newToken, user: userData } = res.data;
    
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData || res.data.data);
    return res.data;
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);