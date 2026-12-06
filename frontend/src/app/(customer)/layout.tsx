"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CircleNotch } from "@phosphor-icons/react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { useAuth } from "@/lib/auth-context";

export interface CustomerLayoutProps {
  children: React.ReactNode;
}

export default function CustomerLayout({ children }: CustomerLayoutProps) {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  // Chuyển hướng về trang đăng nhập nếu người dùng chưa đăng nhập
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-neutral-800"
        style={{ backgroundColor: "var(--color-background, #E8F0D9)" }}
      >
        <CircleNotch size={32} className="animate-spin text-[#285C4D] mb-3" />
        <p className="text-sm font-medium text-neutral-600">
          Đang kiểm tra phiên đăng nhập...
        </p>
      </div>
    );
  }

  if (!user) {
    return null; // Đang chuyển hướng về /login
  }

  const userName = user.fullName || "Khách hàng";
  const userRole = user.roles?.includes("customer")
    ? "Khách hàng cá nhân"
    : "Quản trị viên";

  return (
    <div
      className="min-h-screen flex bg-background text-neutral-900 font-sans"
      style={{ backgroundColor: "var(--color-background, #E8F0D9)" }}
    >
      {/* Desktop Fixed Sidebar: 240px wide, hidden on mobile (<768px) */}
      <div className="hidden md:block fixed inset-y-0 left-0 z-30 w-[240px]">
        <Sidebar className="h-full" />
      </div>

      {/* Main Content Area: Offset by 240px on desktop */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-[240px]">
        {/* Sticky Top Header: shadow-sm, surface white */}
        <Header userName={userName} userRole={userRole} />

        {/* Page Content: Compact padding (p-4 md:p-5), with mobile bottom nav clearance */}
        <main className="flex-1 p-4 md:p-5 pb-20 md:pb-5">
          <div className="w-full max-w-[1440px] mx-auto">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation: Visible only on <768px */}
      <BottomNav />
    </div>
  );
}
