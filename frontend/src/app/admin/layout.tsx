"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  SquaresFour,
  Warning,
  Headset,
  SlidersHorizontal,
  CircleNotch,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useAuth();

  const userRoles = user?.roles || [];
  const hasAdminRole = userRoles.some((role) =>
    ["ops", "compliance", "system_admin"].includes(role)
  );

  // Kiểm tra phân quyền truy cập
  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/login");
      } else if (!hasAdminRole) {
        // Tài khoản không có quyền Admin -> chuyển hướng về Customer Portal
        router.push("/dashboard");
      }
    }
  }, [user, isLoading, hasAdminRole, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-neutral-900 text-white">
        <CircleNotch size={32} className="animate-spin text-emerald-400 mb-3" />
        <p className="text-sm font-medium text-neutral-300">
          Đang xác thực quyền truy cập quản trị...
        </p>
      </div>
    );
  }

  if (!user || !hasAdminRole) {
    return null; // Đang chuyển hướng
  }

  return (
    <div className="admin-portal min-h-screen flex bg-[#F4F6F2] text-neutral-900 font-sans">
      {/* 1. Desktop Fixed Sidebar: 240px nhỏ gọn, màu tối bg-neutral-900 */}
      <div className="hidden md:block fixed inset-y-0 left-0 z-30 w-[240px]">
        <Sidebar className="h-full shadow-lg" forceMode="admin" />
      </div>

      {/* 2. Main Content Area: Offset 240px trên Desktop */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-[240px]">
        {/* Header: Chiều cao chuẩn 72px */}
        <Header />

        {/* Nội dung trang: p-4 trên Mobile, p-6 hoặc p-8 trên Desktop */}
        <main className="flex-1 p-4 md:p-5 lg:p-6 pb-20 md:pb-6">
          <div className="w-full max-w-[1440px] mx-auto">{children}</div>
        </main>
      </div>

      {/* 3. Mobile Admin Bottom Navigation: Hiển thị trên < 768px với nền tối */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-neutral-900/95 backdrop-blur-md border-t border-neutral-800 px-2 py-1.5 flex items-center justify-around shadow-2xl"
        aria-label="Admin Mobile Navigation"
      >
        <Link
          href="/admin/dashboard"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-semibold transition-colors ${
            pathname === "/admin/dashboard"
              ? "text-emerald-400"
              : "text-neutral-400 hover:text-white"
          }`}
        >
          <SquaresFour size={20} weight={pathname === "/admin/dashboard" ? "fill" : "regular"} />
          <span className="text-[10px] mt-0.5">Dashboard</span>
        </Link>

        {userRoles.some((r) => ["ops", "compliance"].includes(r)) && (
          <Link
            href="/admin/alerts"
            className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-semibold transition-colors ${
              pathname.startsWith("/admin/alerts")
                ? "text-emerald-400"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Warning size={20} weight={pathname.startsWith("/admin/alerts") ? "fill" : "regular"} />
            <span className="text-[10px] mt-0.5">Alerts</span>
          </Link>
        )}

        {userRoles.some((r) => ["ops", "compliance"].includes(r)) && (
          <Link
            href="/admin/handoff"
            className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-semibold transition-colors ${
              pathname.startsWith("/admin/handoff")
                ? "text-emerald-400"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Headset size={20} weight={pathname.startsWith("/admin/handoff") ? "fill" : "regular"} />
            <span className="text-[10px] mt-0.5">Handoff</span>
          </Link>
        )}

        {userRoles.some((r) => ["compliance", "system_admin"].includes(r)) && (
          <Link
            href="/admin/policies"
            className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-semibold transition-colors ${
              pathname.startsWith("/admin/policies")
                ? "text-emerald-400"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <SlidersHorizontal
              size={20}
              weight={pathname.startsWith("/admin/policies") ? "fill" : "regular"}
            />
            <span className="text-[10px] mt-0.5">Policy</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
