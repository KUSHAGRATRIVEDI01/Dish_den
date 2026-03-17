import { createContext, useContext, useState, useEffect } from "react";
import { auth } from "./services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);  // checking token on mount

  // On app load — if a token exists, fetch the profile silently
  useEffect(() => {
    if (auth.isLoggedIn()) {
      auth.getProfile()
        .then(data => setUser(data.user))
        .catch(() => auth.logout())          // token expired / invalid
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const data = await auth.login({ email, password });
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await auth.register(payload);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    auth.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
