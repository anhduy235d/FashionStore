import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "accessToken";
const AUTH_KEY = "auth";

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : { isLoggedIn: false, user: null };
  });

  const login = (data) => {
    // data = AuthResponse từ backend: { accessToken, email, fullName, role, ... }
    const newAuth = {
      isLoggedIn: true,
      user: {
        email: data.email,
        fullName: data.fullName,
        role: data.role,
      },
    };

    localStorage.setItem(TOKEN_KEY, data.accessToken);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newAuth));
    setAuthState(newAuth);
  };

  const logout = async () => {
    try {
    } catch (e) {
      // ignore
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(AUTH_KEY);
      setAuthState({ isLoggedIn: false, user: null });
    }
  };

  const value = {
    auth: authState,
    isLoggedIn: authState.isLoggedIn,
    user: authState.user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
