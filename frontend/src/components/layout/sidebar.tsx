"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SquaresFour,
  ChatCircleDots,
  ChartPieSlice,
  Warning,
  PiggyBank,
  HandCoins,
  TrendUp,
  GearSix,
  Bank,
  Sparkle,
  Headset,
  Users,
  ClipboardText,
  SlidersHorizontal,
  BookOpen,
  ShieldCheck,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { Role } from "@/lib/mock-accounts";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{
    size?: number | string;
    weight?: "regular" | "bold" | "fill" | "light" | "thin" | "duotone";
    className?: string;
  }>;
  badge?: string | number;
  allowedRoles?: Role[];
}

// 1. Menu Khách hàng (Customer Portal)
export const CUSTOMER_NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: SquaresFour },
  { id: "chat", label: "Chat AI", href: "/chat", icon: ChatCircleDots },
  { id: "spending", label: "Spending", href: "/spending", icon: ChartPieSlice },
  { id: "alerts", label: "Alerts", href: "/alerts", icon: Warning },
  { id: "savings", label: "Savings", href: "/savings", icon: PiggyBank },
  { id: "loan", label: "Loan Advisory", href: "/loan", icon: HandCoins },
  { id: "forecast", label: "Forecast", href: "/forecast", icon: TrendUp },
  { id: "settings", label: "Settings", href: "/settings", icon: GearSix },
];

export const NAV_ITEMS = CUSTOMER_NAV_ITEMS;

// 2. Toàn bộ định nghĩa Menu Quản trị (Admin Portal)
interface AdminNavDefinition {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{
    size?: number | string;
    weight?: "regular" | "bold" | "fill" | "light" | "thin" | "duotone";
    className?: string;
  }>;
  allowedRoles: Role[];
  getBadge?: (roles: Role[]) => string | null;
}

export const ADMIN_NAV_DEFINITIONS: AdminNavDefinition[] = [
  {
    id: "admin-dashboard",
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: SquaresFour,
    allowedRoles: ["ops", "compliance", "system_admin"],
  },
  {
    id: "admin-alerts",
    label: "Alerts",
    href: "/admin/alerts",
    icon: Warning,
    allowedRoles: ["ops", "compliance"],
    getBadge: (roles) => (roles.includes("compliance") && !roles.includes("ops") ? "Chỉ xem" : null),
  },
  {
    id: "admin-handoff",
    label: "Handoff",
    href: "/admin/handoff",
    icon: Headset,
    allowedRoles: ["ops", "compliance"],
    getBadge: (roles) => (roles.includes("compliance") && !roles.includes("ops") ? "Chỉ xem" : null),
  },
  {
    id: "admin-customers",
    label: "Customers",
    href: "/admin/customers",
    icon: Users,
    allowedRoles: ["ops", "compliance"],
  },
  {
    id: "admin-loans",
    label: "Loan Review",
    href: "/admin/loans",
    icon: HandCoins,
    allowedRoles: ["ops", "compliance"],
    getBadge: (roles) => {
      if (roles.includes("compliance")) return "Đánh giá";
      if (roles.includes("ops")) return "Chỉ xem";
      return null;
    },
  },
  {
    id: "admin-audit",
    label: "Audit Log",
    href: "/admin/audit-log",
    icon: ClipboardText,
    allowedRoles: ["compliance"],
  },
  {
    id: "admin-policies",
    label: "Policy",
    href: "/admin/policies",
    icon: SlidersHorizontal,
    allowedRoles: ["compliance", "system_admin"],
    getBadge: (roles) => (roles.includes("compliance") && !roles.includes("system_admin") ? "Phê duyệt" : null),
  },
  {
    id: "admin-knowledge",
    label: "Knowledge Base",
    href: "/admin/knowledge-base",
    icon: BookOpen,
    allowedRoles: ["compliance", "system_admin"],
    getBadge: (roles) => (roles.includes("compliance") && !roles.includes("system_admin") ? "Phê duyệt" : null),
  },
];

interface SidebarProps {
  className?: string;
  forceMode?: "customer" | "admin";
}

export function Sidebar({ className = "", forceMode }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Xác định chế độ Admin hay Customer
  const isAdmin = forceMode === "admin" || (forceMode !== "customer" && pathname.startsWith("/admin"));

  // Tính toán danh sách menu hiển thị theo quyền RBAC
  let currentNavItems: NavItem[] = [];

  if (isAdmin) {
    currentNavItems = ADMIN_NAV_DEFINITIONS
      .filter((item) => item.allowedRoles.some((role) => userRoles.includes(role)))
      .map((item) => ({
        id: item.id,
        label: item.label,
        href: item.href,
        icon: item.icon,
        badge: item.getBadge ? item.getBadge(userRoles) ?? undefined : undefined,
      }));
  } else {
    currentNavItems = CUSTOMER_NAV_ITEMS;
  }

  const isItemActive = (href: string) => {
    if (pathname === href) return true;
    if (href === "/dashboard" && pathname === "/") return true;
    if (href !== "/" && href !== "/admin" && pathname.startsWith(href + "/")) return true;
    return false;
  };

  return (
    <aside
      className={`relative overflow-hidden w-[240px] min-w-[240px] h-screen flex flex-col justify-between select-none ${
        isAdmin
          ? "bg-neutral-900 border-r border-neutral-800 text-white"
          : "bg-sidebar border-r border-neutral-300 text-neutral-900"
      } ${className}`}
      style={isAdmin ? { backgroundColor: "#171717" } : { backgroundColor: "var(--color-sidebar, #FBFCF8)" }}
      aria-label="Sidebar Navigation"
    >
      {/* Hiệu ứng loan màu chuyển động nhẹ ở nền Sidebar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isAdmin ? "sidebar-ambient-dark" : "sidebar-ambient-light"
        }`}
      />

      {/* Top Section: Logo & Main Navigation */}
      <div className="relative z-10 flex flex-col flex-1 overflow-y-auto no-scrollbar">
        {/* Brand Logo (Thu gọn w-8 h-8) */}
        <div
          className={`h-[60px] px-4 flex items-center ${
            isAdmin ? "border-b border-neutral-800/90" : "border-b border-neutral-200/90"
          }`}
        >
          <Link
            href={isAdmin ? "/admin/dashboard" : "/dashboard"}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]"
          >
            <div className="w-8 h-8 rounded-[4px] bg-primary flex items-center justify-center text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Bank size={18} weight="fill" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-base tracking-tight leading-tight ${
                  isAdmin ? "text-white group-hover:text-emerald-400" : "text-neutral-900 group-hover:text-primary"
                } transition-colors`}
              >
                VietDigi<span className={isAdmin ? "text-emerald-400" : "text-primary"}>Bank</span>
              </span>
              <span
                className={`text-[9.5px] font-bold tracking-wider uppercase leading-tight ${
                  isAdmin ? "text-emerald-400/90" : "text-neutral-500"
                }`}
              >
                {isAdmin ? "Admin Portal" : "AI Financial Portal"}
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 flex-1" aria-label="Main menu">
          <div className="flex items-center justify-between px-2.5 pb-1.5">
            <p
              className={`text-[10.5px] font-bold uppercase tracking-wider ${
                isAdmin ? "text-neutral-400" : "text-neutral-500"
              }`}
            >
              {isAdmin ? "Menu chính" : "Menu chính"}
            </p>
            {isAdmin && userRoles.length > 0 && (
              <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-800/60 px-1.5 py-0.5 rounded-[4px]">
                {(userRoles.includes("ops") && userRoles.includes("compliance")) || userRoles.length > 1
                  ? "Super Admin"
                  : userRoles[0]?.toUpperCase() || "ADMIN"}
              </span>
            )}
          </div>

          <ul className="space-y-1" role="list">
            {currentNavItems.map((item) => {
              const active = isItemActive(item.href);
              const IconComponent = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative overflow-hidden flex items-center justify-between px-2.5 py-2 rounded-[4px] text-sm font-medium transition-all duration-200 ${
                      active
                        ? "sidebar-active-flow bg-[#285C4D] text-white shadow-xs font-semibold"
                        : isAdmin
                        ? "text-neutral-300 hover:text-white"
                        : "text-neutral-700 hover:text-primary"
                    }`}
                  >
                    {/* Hiệu ứng loan màu chuyển động khi hover ở mục chưa active */}
                    {!active && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 rounded-[4px] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 ${
                          isAdmin
                            ? "bg-gradient-to-r from-[#285C4D]/45 via-neutral-800/90 to-neutral-800/40"
                            : "bg-gradient-to-r from-secondary via-secondary/80 to-secondary/35"
                        }`}
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-2 min-w-0">
                      <IconComponent
                        size={20}
                        weight={active ? "fill" : "regular"}
                        className={`transition-transform duration-200 group-hover:scale-105 shrink-0 ${
                          active
                            ? "text-white"
                            : isAdmin
                            ? "text-neutral-400 group-hover:text-emerald-300"
                            : "text-neutral-600 group-hover:text-primary"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge !== undefined && (
                      <span
                        className={`relative z-10 px-1.5 py-0.5 text-[10px] font-semibold rounded-[4px] shrink-0 transition-colors ${
                          active
                            ? "bg-white/20 text-white"
                            : isAdmin
                            ? "bg-neutral-800 text-neutral-300 group-hover:bg-neutral-700"
                            : "bg-secondary text-primary group-hover:bg-primary group-hover:text-white"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Section: Compact AI Assistant Widget or System Status */}
      <div
        className={`relative z-10 p-3 ${
          isAdmin ? "border-t border-neutral-800/90" : "border-t border-neutral-200/90"
        }`}
      >
        <div
          className={`p-2.5 rounded-[4px] shadow-xs flex items-center gap-2 ${
            isAdmin
              ? "bg-neutral-800/80 border border-neutral-700/60 text-white"
              : "bg-white/90 border border-neutral-200 text-neutral-900"
          }`}
        >
          <div
            className={`w-7 h-7 rounded-[4px] flex items-center justify-center shrink-0 ${
              isAdmin ? "bg-emerald-950/70 text-emerald-400 border border-emerald-800/50" : "bg-secondary text-primary"
            }`}
          >
            {isAdmin ? <ShieldCheck size={16} weight="fill" /> : <Sparkle size={16} weight="fill" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-[11px] font-semibold truncate leading-tight ${isAdmin ? "text-white" : "text-neutral-900"}`}>
              {isAdmin ? "Hệ thống Quản trị" : "Trợ lý AI VietDigi"}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className={`text-[10px] truncate leading-tight ${isAdmin ? "text-neutral-400" : "text-neutral-600"}`}>
                {isAdmin ? "Giám sát thời gian thực" : "Sẵn sàng hỗ trợ"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
