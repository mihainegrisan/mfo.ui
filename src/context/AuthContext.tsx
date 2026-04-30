import { createContext, useEffect, useState, type ReactNode } from "react";
import {
  clearAccessToken,
  clearRefreshToken,
  checkIfAuthenticated,
  setAccessToken,
  setRefreshToken,
} from "../auth";
import type AuthContextType from "../Types/AuthContextType";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export { AuthContext };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(checkIfAuthenticated());
  }, []);

  const login = (accessToken: string, refreshToken: string) => {
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    setIsAuthenticated(true);
  };

  const logout = () => {
    clearAccessToken();
    clearRefreshToken();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
