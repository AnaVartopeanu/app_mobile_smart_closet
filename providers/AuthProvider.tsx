import React, { createContext, useContext, useState, PropsWithChildren } from "react";
import { Platform } from "react-native";

// ---------- API base config ----------
// Android emulator -> http://10.0.2.2:8080
// iOS simulator / web -> http://localhost:8080
const API_BASE = Platform.select({
  web: "http://localhost:8080",
  ios: "http://localhost:8080",
  android: "http://10.0.2.2:8080",
  default: "http://localhost:8080",
})!;

const AUTH_BASE = `${API_BASE}/auth`;

// ---------- Types ----------
type User = { id: string; name: string; email?: string; avatar?: string } | null;
type AuthCtx = {
  user: User;
  login: (username: string, pass: string) => Promise<void>;
  logout: () => void;
  signUp: (username: string, pass: string) => Promise<void>;
};
const AuthContext = createContext<AuthCtx>(null as any);
export const useAuth = () => useContext(AuthContext);

type LoginResponse = { id: number; username: string };

// ---------- Provider ----------
export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User>(null);

  const signUp = async (username: string, pass: string) => {
    const res = await fetch(`${AUTH_BASE}/api1/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password: pass }),
    });
    if (!res.ok) throw new Error(await res.text());
    const u = await res.json(); // backend returns full User
    setUser({ id: String(u.id), name: u.username });
  };

  const login = async (username: string, pass: string) => {
    const res = await fetch(`${AUTH_BASE}/api1/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password: pass }),
    });
    if (!res.ok) throw new Error(await res.text());
    const data = (await res.json()) as LoginResponse;
setUser({ id: String(data.id), name: data.username });
console.log("AuthProvider setUser ->", { id: String(data.id), name: data.username })
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, signUp }}>
      {children}
    </AuthContext.Provider>
  );
};
