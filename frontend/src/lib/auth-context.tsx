"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { type MockUser } from "./mock-accounts";
import { getToken, removeToken, isUseMock } from "./api-client";

interface AuthContextType {
  user: MockUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (user: MockUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "vietdigibank_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Đọc thông tin phiên đăng nhập từ localStorage khi tải trang (không tự động đăng nhập mặc định)
  useEffect(() => {
    let active = true;

    const hydrateAuth = () => {
      if (!active) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const token = getToken();

        if (!isUseMock() && !token) {
          // Chế độ API thật: bắt buộc phải có JWT token hợp lệ
          localStorage.removeItem(STORAGE_KEY);
          setUser(null);
          return;
        }

        if (stored) {
          const parsed = JSON.parse(stored) as MockUser;
          setUser(parsed);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(hydrateAuth, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  // Hàm đăng nhập
  const login = (newUser: MockUser) => {
    setUser(newUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    } catch (e) {
      console.error("Lỗi lưu thông tin user vào localStorage:", e);
    }
  };

  // Hàm đăng xuất
  const logout = () => {
    setUser(null);
    removeToken();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Lỗi xóa user khỏi localStorage:", e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
