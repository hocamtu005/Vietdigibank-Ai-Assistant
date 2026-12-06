"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  Sun,
  Moon,
  Desktop,
  SlidersHorizontal,
  ShieldCheck,
  Check,
  Receipt,
  Tag,
  CheckCircle,
  CurrencyCircleDollar,
  ChatCircleDots,
  FloppyDisk,
  Eye,
  Lightbulb,
  Wallet,
  Warning,
  TrendUp,
  Sparkle,
} from "@phosphor-icons/react";

// Bảng màu chuẩn theo Design System (đồng bộ tuyệt đối với Dashboard)
const C = {
  primary: "#285C4D", // Forest Green (Primary)
  blue: "#4C8DAE", // Info Blue
  yellow: "#D3B56B", // Earth Yellow
  sage: "#6E9C76", // Mint Sage Accent
  coral: "#D38873", // Coral Red
  bronze: "#AA7B33", // Bronze
  teal: "#287681", // Teal
  slate: "#8B928D", // Slate Gray
} as const;

// CSS chuyển động đồng bộ với Dashboard + loang màu nền hệ thống
const SETTINGS_CSS = `
@keyframes st-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes st-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes st-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes st-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.st-rise { opacity: 0; animation: st-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.st-ring { animation: st-ring 2s ease-out infinite; }
.st-glow { animation: st-glow 7.5s ease-in-out infinite; }
.st-btn { position: relative; overflow: hidden; }
.st-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.st-btn:hover::after { animation: st-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .st-rise { opacity: 1; animation: none; }
  .st-ring, .st-glow { animation: none; }
  .st-btn:hover::after { animation: none; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;

const delay = (ms: number) =>
  ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

// Nền vàng sáng thì icon dùng màu tối cho dễ nhìn
const iconColorOn = (bg: string) => (bg === C.yellow ? "#16201C" : "#FFFFFF");

function IconChip({
  color,
  size = 32,
  children,
}: {
  color: string;
  size?: number;
  children: React.ReactNode;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-md"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        color: iconColorOn(color),
      }}
    >
      {children}
    </span>
  );
}

// Notification item interface
interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "transaction" | "ai" | "security" | "promotion" | "system";
  unread: boolean;
  actionUrl?: string;
  actionText?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Biến động số dư: +35.000.000 ₫",
    description:
      "Tài khoản thanh toán 9988776655 vừa nhận +35.000.000 ₫ từ CTY CP CONG NGHE ABC. Nội dung: Thanh toan luong thang 10/2026.",
    time: "10 phút trước",
    type: "transaction",
    unread: true,
    actionUrl: "/dashboard",
    actionText: "Xem số dư",
  },
  {
    id: "notif-2",
    title: "Gợi ý trích tiền vào quỹ dự phòng",
    description:
      "Số dư hiện tại đang khá dư dả, bạn có thể chuyển thêm 5.000.000 ₫ vào mục 'Quỹ khẩn cấp' mà vẫn thoải mái chi tiêu trong tuần tới.",
    time: "1 giờ trước",
    type: "ai",
    unread: true,
    actionUrl: "/savings",
    actionText: "Chuyển vào quỹ",
  },
  {
    id: "notif-3",
    title: "Phát hiện đăng nhập trên thiết bị mới",
    description:
      "Tài khoản vừa được đăng nhập từ trình duyệt trên máy tính Windows tại TP. Hồ Chí Minh. Nếu không phải bạn thao tác, hãy kiểm tra ngay.",
    time: "3 giờ trước",
    type: "security",
    unread: true,
    actionUrl: "/alerts",
    actionText: "Kiểm tra bảo mật",
  },
  {
    id: "notif-4",
    title: "Cộng thêm lãi suất tiết kiệm online",
    description:
      "Tặng thêm +0.5%/năm lãi suất khi mở sổ tiết kiệm trực tuyến kỳ hạn từ 6 tháng trở lên ngay trên VietDigiBank.",
    time: "1 ngày trước",
    type: "promotion",
    unread: false,
    actionUrl: "/savings",
    actionText: "Xem chi tiết",
  },
  {
    id: "notif-5",
    title: "Hóa đơn tiền điện sắp đến hạn",
    description:
      "Hóa đơn điện EVN kỳ 10/2026 số tiền 1.850.000 ₫ sẽ được thanh toán tự động từ tài khoản chính vào ngày 05/11/2026.",
    time: "2 ngày trước",
    type: "system",
    unread: false,
    actionUrl: "/spending",
    actionText: "Xem hóa đơn",
  },
];

export default function SettingsPage() {
  // --- State Phần 1: Cài đặt chung ---
  const [monthlyBudgetLimit, setMonthlyBudgetLimit] = useState(30000000);
  const [budgetWarningThreshold, setBudgetWarningThreshold] = useState("80");
  const [minBalanceAlert, setMinBalanceAlert] = useState(2000000);
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">(
    "light"
  );

  // Notification switches
  const [notifSettings, setNotifSettings] = useState({
    balanceChange: true,
    fraudSecurity: true,
    aiWeeklyReport: true,
    promotions: false,
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // --- State Phần 2: Danh sách thông báo ---
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [notifFilter, setNotifFilter] = useState<
    "all" | "unread" | "transaction" | "security"
  >("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.hash === "#notifications"
    ) {
      const el = document.getElementById("notifications");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    showToast("Đã lưu các tùy chỉnh của bạn.");
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const toggleNotifSetting = (key: keyof typeof notifSettings) => {
    setNotifSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    showToast("Đã đánh dấu tất cả thông báo là đã đọc.");
  };

  const markOneAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const unreadCount = notifications.filter((item) => item.unread).length;

  const filteredNotifications = notifications.filter((item) => {
    if (notifFilter === "unread") return item.unread;
    if (notifFilter === "transaction") return item.type === "transaction";
    if (notifFilter === "security") return item.type === "security";
    return true;
  });

  const getNotifMeta = (type: NotificationItem["type"]) => {
    switch (type) {
      case "transaction":
        return {
          color: C.primary,
          label: "Giao dịch",
          icon: <CurrencyCircleDollar size={16} weight="fill" />,
        };
      case "ai":
        return {
          color: C.teal,
          label: "Gợi ý",
          icon: <Lightbulb size={16} weight="fill" />,
        };
      case "security":
        return {
          color: C.coral,
          label: "Bảo mật",
          icon: <ShieldCheck size={16} weight="fill" />,
        };
      case "promotion":
        return {
          color: C.yellow,
          label: "Ưu đãi",
          icon: <Tag size={16} weight="fill" />,
        };
      case "system":
        return {
          color: C.blue,
          label: "Hóa đơn",
          icon: <Receipt size={16} weight="fill" />,
        };
    }
  };

  const toggleItems: Array<{
    key: keyof typeof notifSettings;
    title: string;
    desc: string;
    color: string;
    icon: React.ReactNode;
  }> = [
    {
      key: "balanceChange",
      title: "Biến động số dư",
      desc: "Báo ngay khi tài khoản có tiền vào hoặc tiền ra",
      color: C.primary,
      icon: <Wallet size={14} weight="fill" />,
    },
    {
      key: "fraudSecurity",
      title: "Cảnh báo bảo mật",
      desc: "Báo khi đăng nhập lạ hoặc giao dịch bất thường",
      color: C.coral,
      icon: <ShieldCheck size={14} weight="fill" />,
    },
    {
      key: "aiWeeklyReport",
      title: "Tổng kết chi tiêu tuần",
      desc: "Gửi tóm tắt thu chi và nhắc nhở hạn mức",
      color: C.teal,
      icon: <TrendUp size={14} weight="fill" />,
    },
    {
      key: "promotions",
      title: "Ưu đãi & Lãi suất mới",
      desc: "Cập nhật chương trình cộng lãi suất tiết kiệm",
      color: C.yellow,
      icon: <Sparkle size={14} weight="fill" />,
    },
  ];

  return (
    <div className="relative space-y-3">
      <style>{SETTINGS_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="st-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.sage}22 0%, ${C.primary}12 55%, transparent 75%)`,
          }}
        />
        <div
          className="st-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.blue}0D 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 rounded-lg bg-[#F4F9F6] px-3.5 py-2.5 text-xs font-semibold text-primary shadow-xl ring-1 ring-emerald-200/70 animate-in fade-in slide-in-from-top-4 duration-200 md:text-sm">
          <IconChip color={C.sage} size={24}>
            <CheckCircle size={14} weight="fill" />
          </IconChip>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. Banner Cài đặt & Thông báo (Chuẩn Banner Dashboard)   */}
      {/* ======================================================== */}
      <section
        className="st-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
        style={delay(0)}
      >
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-secondary/70 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] md:block"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary">
              <span className="relative flex h-2 w-2">
                <span className="st-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Tùy chỉnh tài khoản
            </span>

            <h1 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Cài đặt hạn mức &amp; Hộp thư thông báo
            </h1>

            <p className="text-xs text-neutral-700 md:text-sm">
              Điều chỉnh mức nhắc nhở chi tiêu hàng tháng và theo dõi biến động mới nhất.
            </p>
          </div>

          {/* Thanh công cụ nhanh: Giao diện + Lưu + Nhảy tới thông báo */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Chọn chế độ hiển thị */}
            <div className="inline-flex items-center rounded-md bg-neutral-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                title="Giao diện Sáng"
                className={`flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-semibold transition-all cursor-pointer ${
                  themeMode === "light"
                    ? "bg-white font-bold text-primary shadow-2xs"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                <Sun
                  size={14}
                  weight="fill"
                  style={{
                    color: themeMode === "light" ? C.bronze : undefined,
                  }}
                />
                <span>Sáng</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                title="Giao diện Tối"
                className={`flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-semibold transition-all cursor-pointer ${
                  themeMode === "dark"
                    ? "bg-white font-bold text-primary shadow-2xs"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                <Moon
                  size={14}
                  weight="fill"
                  style={{ color: themeMode === "dark" ? C.blue : undefined }}
                />
                <span>Tối</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("system")}
                title="Theo thiết bị"
                className={`flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-semibold transition-all cursor-pointer ${
                  themeMode === "system"
                    ? "bg-white font-bold text-primary shadow-2xs"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                <Desktop
                  size={14}
                  weight="fill"
                  style={{
                    color: themeMode === "system" ? C.teal : undefined,
                  }}
                />
                <span>Tự động</span>
              </button>
            </div>

            {/* Nút Lưu cài đặt */}
            <button
              type="button"
              onClick={handleSaveSettings}
              className={`st-btn inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                saveSuccess
                  ? "bg-secondary text-primary"
                  : "bg-primary text-white hover:bg-primary-600"
              }`}
            >
              {saveSuccess ? (
                <>
                  <Check size={14} weight="bold" />
                  <span>Đã lưu</span>
                </>
              ) : (
                <>
                  <FloppyDisk size={14} weight="bold" />
                  <span>Lưu cài đặt</span>
                </>
              )}
            </button>

            {/* Link nhảy nhanh tới Thông báo */}
            <a
              href="#notifications"
              className="relative inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-900/10 transition-colors hover:bg-neutral-50"
            >
              <Bell
                size={14}
                weight="fill"
                style={{ color: unreadCount > 0 ? C.coral : C.primary }}
              />
              <span>Thông báo</span>
              {unreadCount > 0 && (
                <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-sm bg-danger px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </a>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. Lưới 2 cột: 1/3 Cài đặt chung - 2/3 Thông báo         */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-3">
        {/* CỘT TRÁI (1/3): CÀI ĐẶT CHUNG (Không viền màu) */}
        <section
          className="st-rise space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 lg:col-span-1"
          style={delay(80)}
        >
          <div className="flex items-center gap-2.5 border-b border-neutral-100 pb-2.5">
            <IconChip color={C.primary} size={30}>
              <SlidersHorizontal size={16} weight="bold" />
            </IconChip>
            <div>
              <h2 className="text-sm font-bold tracking-tight text-neutral-900">
                Thiết lập hạn mức &amp; Cảnh báo
              </h2>
              <p className="text-[11px] text-neutral-500">
                Nhắc nhở tự động khi chi tiêu gần chạm mức đặt ra
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Khung Hạn mức Ngân sách & Cảnh báo Số dư */}
            <div className="space-y-3 rounded-md bg-neutral-50 p-3">
              <div className="flex items-center gap-2 border-b border-neutral-200/70 pb-2">
                <IconChip color={C.blue} size={24}>
                  <CurrencyCircleDollar size={14} weight="fill" />
                </IconChip>
                <h3 className="text-xs font-bold text-neutral-900">
                  Ngân sách &amp; Số dư tối thiểu
                </h3>
              </div>

              {/* 1. Hạn mức chi tiêu tháng */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="budget-input"
                    className="font-semibold text-neutral-800"
                  >
                    Hạn mức chi tháng:
                  </label>
                  <span className="text-xs font-extrabold text-primary tabular-nums">
                    {new Intl.NumberFormat("vi-VN").format(monthlyBudgetLimit)}{" "}
                    ₫
                  </span>
                </div>
                <input
                  id="budget-input"
                  type="range"
                  min="10000000"
                  max="100000000"
                  step="5000000"
                  value={monthlyBudgetLimit}
                  onChange={(e) =>
                    setMonthlyBudgetLimit(Number(e.target.value))
                  }
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-neutral-200 accent-[#285C4D]"
                />
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>10 triệu</span>
                  <span>50 triệu</span>
                  <span>100 triệu</span>
                </div>
              </div>

              {/* 2. Ngưỡng cảnh báo chi tiêu */}
              <div className="space-y-1.5 pt-0.5">
                <label className="block text-[11px] font-semibold text-neutral-700">
                  Nhắc khi đã dùng tới mức:
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["70", "80", "90"].map((threshold) => (
                    <button
                      key={threshold}
                      type="button"
                      onClick={() => setBudgetWarningThreshold(threshold)}
                      className={`rounded-md py-1.5 text-center text-xs font-bold transition-all cursor-pointer ${
                        budgetWarningThreshold === threshold
                          ? "bg-primary text-white shadow-2xs"
                          : "bg-white text-neutral-600 ring-1 ring-neutral-900/5 hover:bg-secondary/60 hover:text-primary"
                      }`}
                    >
                      {threshold}%
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Ngưỡng cảnh báo số dư tối thiểu */}
              <div className="space-y-1 pt-0.5">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="min-balance-input"
                    className="font-semibold text-neutral-800"
                  >
                    Báo khi số dư dưới:
                  </label>
                  <span className="text-xs font-extrabold text-neutral-900 tabular-nums">
                    {new Intl.NumberFormat("vi-VN").format(minBalanceAlert)} ₫
                  </span>
                </div>
                <input
                  id="min-balance-input"
                  type="range"
                  min="500000"
                  max="10000000"
                  step="500000"
                  value={minBalanceAlert}
                  onChange={(e) => setMinBalanceAlert(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-neutral-200 accent-[#285C4D]"
                />
              </div>
            </div>

            {/* Khung Công tắc nhận Thông báo */}
            <div className="space-y-2.5 rounded-md bg-neutral-50 p-3">
              <div className="flex items-center gap-2 border-b border-neutral-200/70 pb-2">
                <IconChip color={C.bronze} size={24}>
                  <Bell size={14} weight="fill" />
                </IconChip>
                <h3 className="text-xs font-bold text-neutral-900">
                  Loại thông báo muốn nhận
                </h3>
              </div>

              <div className="space-y-1.5">
                {toggleItems.map((item) => {
                  const enabled = notifSettings[item.key];
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-2.5 rounded-md bg-white p-2.5 shadow-2xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <IconChip color={item.color} size={26}>
                          {item.icon}
                        </IconChip>
                        <div className="min-w-0">
                          <span className="block truncate text-xs font-bold text-neutral-900">
                            {item.title}
                          </span>
                          <span className="block truncate text-[10px] text-neutral-500">
                            {item.desc}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleNotifSetting(item.key)}
                        aria-label={item.title}
                        className={`flex h-5 w-9 shrink-0 items-center rounded-sm p-0.5 transition-colors duration-200 cursor-pointer ${
                          enabled ? "bg-primary" : "bg-neutral-300"
                        }`}
                      >
                        <div
                          className={`h-4 w-4 rounded-xs bg-white shadow-2xs transition-transform duration-200 ${
                            enabled ? "translate-x-4" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CỘT PHẢI (2/3): DANH SÁCH THÔNG BÁO GẦN ĐÂY (Không viền màu) */}
        <section
          id="notifications"
          style={delay(150)}
          className="st-rise scroll-mt-20 space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 lg:col-span-2"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.teal} size={30}>
                <Bell size={16} weight="fill" />
              </IconChip>
              <div>
                <h2 className="text-sm font-bold tracking-tight text-neutral-900">
                  Thông báo gần đây
                </h2>
                <p className="text-[11px] text-neutral-500">
                  {unreadCount > 0
                    ? `Bạn có ${unreadCount} thông báo mới chưa xem`
                    : "Bạn đã xem hết tất cả thông báo"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className={`inline-flex items-center gap-1.5 self-start rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all sm:self-auto ${
                unreadCount > 0
                  ? "bg-white text-neutral-800 ring-1 ring-neutral-900/10 hover:bg-secondary hover:text-primary cursor-pointer"
                  : "bg-transparent text-neutral-400 cursor-not-allowed"
              }`}
            >
              <CheckCircle size={14} weight="bold" />
              <span>Đánh dấu đã đọc hết</span>
            </button>
          </div>

          {/* Thanh lọc thông báo */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "Tất cả" },
              { id: "unread", label: `Chưa đọc (${unreadCount})` },
              { id: "transaction", label: "Tiền vào / ra" },
              { id: "security", label: "Bảo mật" },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setNotifFilter(pill.id as typeof notifFilter)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  notifFilter === pill.id
                    ? "bg-primary font-bold text-white shadow-2xs"
                    : "bg-neutral-50 text-neutral-700 ring-1 ring-neutral-900/5 hover:bg-secondary/60"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Danh sách Thông báo */}
          <div className="space-y-2">
            {filteredNotifications.length === 0 ? (
              <div className="space-y-2 rounded-md bg-neutral-50 p-7 text-center text-neutral-500">
                <div className="mx-auto flex justify-center">
                  <IconChip color={C.slate} size={34}>
                    <Bell size={18} weight="fill" />
                  </IconChip>
                </div>
                <p className="text-xs font-semibold text-neutral-700">
                  Không có thông báo nào trong mục này
                </p>
              </div>
            ) : (
              filteredNotifications.map((notif) => {
                const meta = getNotifMeta(notif.type);
                return (
                  <div
                    key={notif.id}
                    onClick={() => markOneAsRead(notif.id)}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-md p-3 transition-all ${
                      notif.unread
                        ? "bg-[#F4F8F3] shadow-2xs ring-1 ring-neutral-900/5 hover:bg-secondary/60"
                        : "bg-neutral-50/70 text-neutral-600 hover:bg-neutral-100/70"
                    }`}
                  >
                    {/* Icon loại thông báo */}
                    <IconChip color={meta.color} size={32}>
                      {meta.icon}
                    </IconChip>

                    {/* Nội dung thông báo */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="rounded-sm bg-white px-1.5 py-0.5 text-[10px] font-bold text-neutral-700 ring-1 ring-neutral-900/5">
                            {meta.label}
                          </span>
                          <h4
                            className={`truncate text-xs tracking-tight md:text-sm ${
                              notif.unread
                                ? "font-bold text-neutral-900"
                                : "font-semibold text-neutral-700"
                            }`}
                          >
                            {notif.title}
                          </h4>
                          {notif.unread && (
                            <span
                              className="inline-block h-2 w-2 shrink-0 rounded-full bg-danger"
                              title="Chưa đọc"
                            />
                          )}
                        </div>
                        <span className="shrink-0 text-[11px] font-medium text-neutral-500">
                          {notif.time}
                        </span>
                      </div>

                      <p className="pr-2 text-xs leading-relaxed text-neutral-700">
                        {notif.description}
                      </p>

                      {/* Nút hành động đính kèm */}
                      {notif.actionUrl && (
                        <div className="pt-0.5">
                          <Link
                            href={notif.actionUrl}
                            onClick={(e) => {
                              e.stopPropagation();
                              markOneAsRead(notif.id);
                            }}
                            className="inline-flex items-center gap-1 rounded-sm bg-white px-2.5 py-1 text-[11px] font-bold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary"
                          >
                            <Eye size={12} weight="bold" />
                            <span>{notif.actionText || "Xem chi tiết"}</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>

      {/* ======================================================== */}
      {/* 3. Hỗ trợ bảo mật & Cài đặt riêng (Không viền màu)       */}
      {/* ======================================================== */}
      <div className="flex flex-col justify-between gap-2.5 rounded-lg bg-surface p-3.5 text-xs text-neutral-700 shadow-sm ring-1 ring-neutral-900/5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <IconChip color={C.coral} size={26}>
            <Warning size={14} weight="fill" />
          </IconChip>
          <span>
            Thấy giao dịch lạ hoặc cần khóa thẻ khẩn cấp? Liên hệ hỗ trợ ngay để
            được xử lý kịp thời.
          </span>
        </div>
        <Link
          href="/chat"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-primary-600 sm:self-auto"
        >
          <ChatCircleDots size={14} weight="fill" />
          <span>Nhắn trợ lý hỗ trợ</span>
        </Link>
      </div>
    </div>
  );
}