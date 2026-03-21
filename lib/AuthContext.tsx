"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "./api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "BUYER" | "SELLER" | "SUPER_ADMIN" | "BUILDER";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  signup: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getRoleRoute = (role: string) => {
  const r = role?.toUpperCase();
  if (r === "SUPER_ADMIN" || r === "ADMIN") return "/admin-dashboard";
  if (r === "SELLER") return "/seller-dashboard";
  if (r === "BUILDER") return "/builder-dashboard";
  return "/home";
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const fetchProfile = async () => {
    try {
      const data = await api("/auth/profile");
      setUser(data);

      // If user is logged in and on a public/auth page, redirect to dashboard
      const path = window.location.pathname;
      if (path === "/login" || path === "/signup" || path === "/") {
        window.location.href = getRoleRoute(data.role || data.user?.role);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const login = async (credentials: any) => {
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      // Save token to localStorage for header-based auth
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      setUser(data);

      const destination = getRoleRoute(data.role || data.user?.role);
      window.location.href = destination;

    } catch (error: any) {
      throw error;
    }
  };

  const signup = async (userData: any) => {
    try {
      const data = await api("/auth/signup", {
        method: "POST",
        body: JSON.stringify(userData),
      });

      if (data) {
        // Save token to localStorage for header-based auth
        if (data.token) {
          localStorage.setItem("token", data.token);
        }
        window.location.href = getRoleRoute(userData.role);
      } else {
        router.push("/login");
      }
    } catch (error: any) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem("token");
      setUser(null);
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};