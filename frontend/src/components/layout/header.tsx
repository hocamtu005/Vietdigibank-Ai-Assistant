"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, CaretDown, SignOut, User as UserIcon, ArrowSquareOut } from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";

export interface HeaderProps {
  title?: string;
  userName?: string;
  userRole?: string;
  avatarUrl?: string;
  unreadCount?: number;
  className?: string;
}

// Map default titles based on current route path
const ROUTE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/dashboard": "Dashboard",
  "/chat": "Chat AI Assistant",
  "/spending": "Spending Analysis",
  "/alerts": "Alerts & Fraud Detection",
  "/savings": "Saving Goals",
  "/loan": "Loan Advisory",
  "/forecast": "Cashflow Forecast",
  "/settings": "Cài đặt & Thông báo",
  "/admin": "Admin Dashboard",
  "/admin/dashboard": "Admin Dashboard",
  "/admin/alerts": "Alert Management",
  "/admin/handoff": "Handoff Queue",
  "/admin/customers": "Customer List",
  "/admin/loan-review": "Xem lại đề xuất vay",
  "/admin/loans": "Loan Review",
  "/admin/audit-log": "Audit Log",
  "/admin/policy": "Cấu hình Chính sách & Tham số AI",
  "/admin/policies": "Policy",
  "/admin/knowledge-base": "Knowledge Base",
};

export function Header({
  title,
  userName,
  userRole,
  avatarUrl,
  unreadCount = 3,
  className = "",
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAdminPath = pathname.startsWith("/admin");

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Xử lý đăng xuất
  const handleLogout = () => {
    setIsDropdownOpen(false);
    logout();
    router.push("/login");
  };

  const finalUserName = userName || user?.fullName || "Nguyễn Minh Anh";
  const finalEmail = user?.email || "minhanh.nguyen@email.com";
  
  // Format role label gọn gàng
  const getRoleLabel = () => {
    if (userRole) return userRole;
    const roles = user?.roles || [];
    if (roles.includes("ops") && roles.includes("compliance") && roles.includes("system_admin")) return "Super Admin";
    if (roles.includes("ops")) return "Bank Ops";
    if (roles.includes("compliance")) return "Compliance";
    if (roles.includes("system_admin")) return "System Admin";
    return "Khách hàng cá nhân";
  };

  const finalUserRole = getRoleLabel();

  // If title prop is omitted, resolve from route
  const currentTitle =
    title || ROUTE_TITLES[pathname] || (isAdminPath ? "Admin Portal" : "VietDigiBank Portal");

  // Default avatar using ui-avatars.com with VietDigiBank brand colors
  const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    finalUserName
  )}&background=285C4D&color=FFFFFF&bold=true&size=128`;

  const finalAvatar = avatarUrl || defaultAvatar;

  return (
    <header
      className={`sticky top-0 z-30 h-[72px] border-b px-4 flex items-center justify-between shadow-xs ${isAdminPath ? "admin-header-surface border-neutral-800 text-white" : "header-gradient-surface bg-gradient-to-r from-[#FBFCF8] to-[#E8F0D9] border-neutral-200/90"} ${className}`}
    >
      {/* Lớp loang màu chuyển động nhẹ đồng bộ với Sidebar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${isAdminPath ? "admin-header-ambient" : "header-ambient-bleed"}`}
      />

      {/* Left: Page Title */}
      <div className="relative z-10 flex items-center gap-2.5 min-w-0 pr-2">
        <h1 className={`text-lg sm:text-xl font-bold tracking-tight truncate leading-tight ${isAdminPath ? "text-white" : "text-neutral-900"}`}>
          {currentTitle}
        </h1>
        {isAdminPath && (
          <span className="hidden sm:inline-flex items-center rounded-[4px] border border-amber-300/40 bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs shrink-0">
            Admin
          </span>
        )}
      </div>

      {/* Right: Actions & User Profile */}
      <div className="relative z-10 flex items-center gap-2.5 sm:gap-3.5 shrink-0">
        {/* Notification Bell */}
        <Link
          href={isAdminPath ? "/admin/alerts" : "/settings#notifications"}
          aria-label={`Thông báo (${unreadCount} chưa đọc)`}
          className={`relative w-9 h-9 flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 ${isAdminPath ? "text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:ring-emerald-400" : "text-neutral-700 hover:text-primary hover:bg-white/60 focus-visible:ring-primary"}`}
        >
          <Bell size={19} weight={unreadCount > 0 ? "fill" : "regular"} />

          {unreadCount > 0 && (
            <span
              className={`absolute top-0.5 right-0.5 h-4 min-w-[16px] px-1 bg-[#A43F35] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs ${isAdminPath ? "ring-2 ring-neutral-900" : "ring-2 ring-[#FBFCF8]"}`}
              aria-hidden="true"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        {/* Vertical Divider */}
        <div className={`h-6 w-px hidden sm:block ${isAdminPath ? "bg-neutral-700" : "bg-neutral-300/80"}`} />

        {/* User Profile Dropdown Menu */}
        <div className="relative flex items-center" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
            className={`flex items-center gap-2 sm:gap-2.5 p-1 sm:px-2 sm:py-1 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 cursor-pointer select-none ${isAdminPath ? "hover:bg-white/10 focus-visible:ring-emerald-400" : "hover:bg-white/60 focus-visible:ring-primary"}`}
          >
            {/* Avatar 32px */}
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={finalAvatar}
                alt={finalUserName}
                width={32}
                height={32}
                className={`w-8 h-8 rounded-full object-cover ring-2 shadow-xs ${isAdminPath ? "ring-neutral-700" : "ring-white/80"}`}
              />
              {/* Online Status Indicator */}
              <span
                className={`absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full ring-2 ${isAdminPath ? "ring-neutral-900" : "ring-white"}`}
                title="Trực tuyến"
              />
            </div>

            {/* Name & Role Text */}
            <div className="hidden sm:flex flex-col text-left">
              <span className={`text-sm font-semibold leading-tight ${isAdminPath ? "text-white" : "text-neutral-900"}`}>
                {finalUserName}
              </span>
              <span className={`text-[11px] leading-tight ${isAdminPath ? "text-neutral-400" : "text-neutral-600"}`}>
                {finalUserRole}
              </span>
            </div>

            {/* Caret icon */}
            <CaretDown
              size={14}
              weight="bold"
              className={`${isAdminPath ? "text-neutral-400" : "text-neutral-600"} hidden sm:block transition-transform duration-200 ${
                isDropdownOpen ? `rotate-180 ${isAdminPath ? "text-white" : "text-neutral-900"}` : ""
              }`}
            />
          </button>

          {/* Dropdown Menu Popup */}
          {isDropdownOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-neutral-200/90 p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
              role="menu"
              aria-orientation="vertical"
            >
              {/* Tiêu đề: Tên và Email */}
              <div className="px-3 py-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center shrink-0">
                    <UserIcon size={16} weight="bold" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-neutral-900 truncate">
                      {finalUserName}
                    </p>
                    <p className="text-xs text-neutral-500 truncate">
                      {finalEmail}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-500">
                  <span>Vai trò</span>
                  <span className="px-2 py-0.5 rounded-full font-semibold bg-[#E8F0D9] text-[#285C4D]">
                    {finalUserRole}
                  </span>
                </div>
              </div>

              {/* Dòng kẻ ngang */}
              <div className="my-1.5 border-t border-neutral-100" />

              {/* Nút chuyển đổi giao diện Portal nếu có quyền */}
              {isAdminPath ? (
                <Link
                  href="/dashboard"
                  onClick={() => setIsDropdownOpen(false)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  <span>Chuyển sang Customer Portal</span>
                  <ArrowSquareOut size={14} className="text-neutral-400" />
                </Link>
              ) : (
                user?.roles?.some((r) => ["ops", "compliance", "system_admin"].includes(r)) && (
                  <Link
                    href="/admin/dashboard"
                    onClick={() => setIsDropdownOpen(false)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors"
                  >
                    <span>Vào trang Quản trị (Admin)</span>
                    <ArrowSquareOut size={14} className="text-neutral-400" />
                  </Link>
                )
              )}

              <div className="my-1 border-t border-neutral-100" />

              {/* Nút Đăng xuất */}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors focus:outline-none focus:bg-red-50 cursor-pointer"
                role="menuitem"
              >
                <SignOut size={18} weight="bold" className="shrink-0" />
                <span>Đăng xuất</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
