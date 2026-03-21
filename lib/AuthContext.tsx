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

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const fetchProfile = async () => {
    try {
      const data = await api("/auth/profile");
      setUser(data);

      // If user is logged in and on an auth page, redirect them
      const path = window.location.pathname;
      if (path === "/login" || path === "/signup" || path === "/") {
        const role = (data.role || data.user?.role)?.toUpperCase() || "";
        
        if (role === "SUPER_ADMIN" || role === "ADMIN") {
          router.push("/admin-dashboard");
        } else if (role === "SELLER") {
          router.push("/seller-dashboard");
        } else if (role === "BUILDER") {
          router.push("/builder-dashboard");
        } else {
          router.push("/home");
        }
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
      setUser(data);

      // Redirect based on role
      const role = (data.role || data.user?.role)?.toUpperCase() || "";
      
      if (role === "SUPER_ADMIN" || role === "ADMIN") {
        router.push("/admin-dashboard");
      } else if (role === "SELLER") {
        router.push("/seller-dashboard");
      } else if (role === "BUILDER") {
        router.push("/builder-dashboard");
      } else if (role === "BUYER") {
        router.push("/home");
      } else {
        router.push("/home"); // Default fallback
      }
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
      // After signup, we might want to log them in or redirect based on role
      // If backend sends cookie, we can fetch profile and redirect
      // For now, let's redirect to login for simplicity or home if auto-logged-in
      if (data) {
        // Redirect based on role if possible, otherwise home or login
        if (userData.role === "SELLER") router.push("/seller-dashboard");
        else if (userData.role === "BUILDER") router.push("/builder-dashboard");
        else router.push("/home");
      } else {
        router.push("/login");
      }
    } catch (error: any) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Assuming there's a logout endpoint that clears the cookie
      // If not, we just clear the local state
      // await api("/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/login");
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
