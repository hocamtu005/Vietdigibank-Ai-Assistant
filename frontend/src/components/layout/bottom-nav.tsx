"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SquaresFour,
  ChatCircleDots,
  Warning,
  GearSix,
} from "@phosphor-icons/react";

interface BottomNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number | string; weight?: "regular" | "bold" | "fill" | "light" | "thin" | "duotone"; className?: string }>;
  badge?: number;
}

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: SquaresFour,
  },
  {
    label: "Chat",
    href: "/chat",
    icon: ChatCircleDots,
  },
  {
    label: "Alerts",
    href: "/alerts",
    icon: Warning,
  },
  {
    label: "Cài đặt",
    href: "/settings",
    icon: GearSix,
  },
];

interface BottomNavProps {
  className?: string;
}

export function BottomNav({ className = "" }: BottomNavProps) {
  const pathname = usePathname();

  const isItemActive = (href: string) => {
    if (pathname === href) return true;
    if (href === "/dashboard" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href + "/")) return true;
    return false;
  };

  return (
    <nav
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-surface border-t border-neutral-200 shadow-lg px-2 flex items-center ${className}`}
      style={{ backgroundColor: "var(--color-surface, #FFFFFF)" }}
      aria-label="Bottom Navigation"
    >
      <ul className="grid grid-cols-4 items-center w-full gap-1">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const active = isItemActive(item.href);
          const IconComponent = item.icon;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center h-13 py-1 px-1 rounded-xl transition-all duration-200 active:scale-95 ${
                  active
                    ? "text-primary font-bold"
                    : "text-neutral-600 hover:text-primary font-medium"
                }`}
              >
                <div className="relative">
                  <div
                    className={`p-1 rounded-lg transition-colors ${
                      active ? "bg-secondary text-primary" : ""
                    }`}
                  >
                    <IconComponent
                      size={22}
                      weight={active ? "fill" : "regular"}
                    />
                  </div>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 bg-[#A43F35] text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white"
                      aria-hidden="true"
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-[11px] mt-0.5 tracking-tight truncate max-w-full">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default BottomNav;

