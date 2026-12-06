"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldWarning,
  Warning,
  Info,
  CheckCircle,
  ShieldCheck,
  Clock,
  ArrowRight,
  X,
  Funnel,
  ArrowsClockwise,
  BellRinging,
  Wallet,
  PiggyBank,
} from "@phosphor-icons/react";
import { apiClient, getToken, type AlertItem } from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";

type FilterTab = "all" | "fraud" | "budget" | "low_balance";
type AlertCategory = "fraud" | "budget" | "low_balance";
type AlertSeverity = "high" | "medium" | "low";

interface CustomerAlert {
  id: string;
  type: AlertCategory;
  severity: AlertSeverity;
  title: string;
  message: string;
  timestamp: string;
  source: string;
  amount: number;
  merchant?: string;
  isRead: boolean;
}

interface ToastState {
  type: "success" | "danger";
  message: string;
}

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
const ALERTS_CSS = `
@keyframes al-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes al-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes al-pulse-soft { 0%,100% { opacity: 1; } 50% { opacity: .45; } }
@keyframes al-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes al-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.al-rise { opacity: 0; animation: al-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.al-ring { animation: al-ring 2s ease-out infinite; }
.al-pulse { animation: al-pulse-soft 2.6s ease-in-out infinite; }
.al-glow { animation: al-glow 7.5s ease-in-out infinite; }
.al-btn { position: relative; overflow: hidden; }
.al-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.al-btn:hover::after { animation: al-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .al-rise { opacity: 1; animation: none; }
  .al-ring, .al-pulse, .al-glow { animation: none; }
  .al-btn:hover::after { animation: none; }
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

const FILTER_TABS: {
  id: FilterTab;
  label: string;
  color: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "all",
    label: "Tất cả thông báo",
    color: C.primary,
    icon: <BellRinging size={13} weight="fill" />,
  },
  {
    id: "fraud",
    label: "Giao dịch lạ",
    color: C.coral,
    icon: <ShieldWarning size={13} weight="fill" />,
  },
  {
    id: "budget",
    label: "Hạn mức chi",
    color: C.bronze,
    icon: <PiggyBank size={13} weight="fill" />,
  },
  {
    id: "low_balance",
    label: "Số dư thấp",
    color: C.blue,
    icon: <Wallet size={13} weight="fill" />,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
};

const formatDateTime = (timestamp: string) => {
  try {
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) return timestamp;
    return date.toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return timestamp;
  }
};

export default function AlertsPage() {
  const [alertsList, setAlertsList] = useState<CustomerAlert[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [toast, setToast] = useState<ToastState | null>(null);

  // Quản lý trạng thái xử lý của từng cảnh báo (active | confirmed | reported)
  const [alertStatuses, setAlertStatuses] = useState<
    Record<string, "active" | "confirmed" | "reported">
  >({});

  // Map dữ liệu AlertItem sang CustomerAlert
  const mapAlertItems = useCallback((rawData: AlertItem[]): CustomerAlert[] => {
    return rawData.map((item) => {
      const amt = item.amount || 0;
      const sev: AlertSeverity =
        item.severity === "high" ||
        item.severity === "medium" ||
        item.severity === "low"
          ? item.severity
          : amt >= 20000000
          ? "high"
          : "medium";

      const lowerType = `${item.type || ""} ${item.category || ""}`.toLowerCase();
      let cat: AlertCategory = "fraud";
      if (lowerType.includes("ngân sách") || lowerType.includes("budget")) {
        cat = "budget";
      } else if (lowerType.includes("số dư") || lowerType.includes("balance")) {
        cat = "low_balance";
      }

      const title = item.type
        ? `${item.type} (${formatCurrency(amt)})`
        : `Giao dịch cần kiểm tra ${formatCurrency(amt)} tại ${
            item.merchant || "Đơn vị thanh toán"
          }`;

      const message =
        item.description ||
        `Hệ thống ghi nhận giao dịch ${formatCurrency(amt)} tại ${
          item.merchant || "điểm thanh toán"
        } khác với thói quen chi tiêu thường ngày của bạn.`;

      return {
        id: String(item.id),
        type: cat,
        severity: sev,
        title,
        message,
        timestamp: item.transaction_date,
        source: item.merchant || "Hệ thống giám sát giao dịch",
        amount: amt,
        merchant: item.merchant,
        isRead: item.status === "closed",
      };
    });
  }, []);

  // Gọi API lấy cảnh báo từ Backend
  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = getToken() || undefined;
      const rawData: AlertItem[] = await apiClient.getAlerts(token);
      setAlertsList(mapAlertItems(rawData));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Chưa tải được danh sách cảnh báo từ máy chủ.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [mapAlertItems]);

  useEffect(() => {
    let cancelled = false;
    const token = getToken() || undefined;

    apiClient
      .getAlerts(token)
      .then((rawData) => {
        if (!cancelled) {
          setAlertsList(mapAlertItems(rawData));
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Chưa tải được danh sách cảnh báo từ máy chủ.";
          setError(msg);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [mapAlertItems]);

  // Lọc cảnh báo theo tab đang chọn
  const filteredAlerts = useMemo(() => {
    if (activeFilter === "all") return alertsList;
    return alertsList.filter((alert) => alert.type === activeFilter);
  }, [alertsList, activeFilter]);

  // Đếm số lượng theo từng tab
  const counts = useMemo(() => {
    return {
      all: alertsList.length,
      fraud: alertsList.filter((a) => a.type === "fraud").length,
      budget: alertsList.filter((a) => a.type === "budget").length,
      low_balance: alertsList.filter((a) => a.type === "low_balance").length,
    };
  }, [alertsList]);

  // Thống kê số cảnh báo chưa xử lý & cảnh báo mức cao
  const summaryStats = useMemo(() => {
    const unresolved = alertsList.filter(
      (a) => !a.isRead && (alertStatuses[a.id] || "active") === "active"
    ).length;
    const highPriority = alertsList.filter(
      (a) =>
        a.severity === "high" &&
        !a.isRead &&
        (alertStatuses[a.id] || "active") === "active"
    ).length;
    const resolved = alertsList.filter(
      (a) => a.isRead || (alertStatuses[a.id] && alertStatuses[a.id] !== "active")
    ).length;
    return { unresolved, highPriority, resolved };
  }, [alertsList, alertStatuses]);

  const showToast = (
    message: string,
    type: "success" | "danger" = "success"
  ) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleConfirmMe = (alertId: string) => {
    setAlertStatuses((prev) => ({
      ...prev,
      [alertId]: "confirmed",
    }));
    showToast(
      "Đã xác nhận giao dịch này do bạn thực hiện. Cảnh báo đã được đóng.",
      "success"
    );
  };

  const handleReportFraud = (alertId: string) => {
    setAlertStatuses((prev) => ({
      ...prev,
      [alertId]: "reported",
    }));
    showToast(
      "Đã ghi nhận báo cáo giao dịch lạ. Hệ thống đang tạm khóa giao dịch và chuyển bộ phận hỗ trợ.",
      "danger"
    );
  };

  const getSeverityMeta = (severity: AlertSeverity) => {
    switch (severity) {
      case "high":
        return {
          label: "Cần xem ngay",
          chipColor: C.coral,
          badgeClass: "bg-[#F5DEDA] text-[#A43F35]",
          icon: ShieldWarning,
        };
      case "medium":
        return {
          label: "Lưu ý",
          chipColor: C.yellow,
          badgeClass: "bg-[#F6EAC8] text-[#93661B]",
          icon: Warning,
        };
      case "low":
      default:
        return {
          label: "Thông tin",
          chipColor: C.teal,
          badgeClass: "bg-[#DCEFF2] text-[#287681]",
          icon: Info,
        };
    }
  };

  const getCategoryMeta = (type?: AlertCategory) => {
    switch (type) {
      case "fraud":
        return { label: "Giao dịch lạ", color: C.coral };
      case "budget":
        return { label: "Hạn mức chi", color: C.bronze };
      case "low_balance":
        return { label: "Số dư thấp", color: C.blue };
      default:
        return { label: "Hệ thống", color: C.slate };
    }
  };

  // Class thẻ chuẩn đồng bộ 100% với Dashboard (không viền màu)
  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label =
    "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  return (
    <div className="relative space-y-3">
      <style>{ALERTS_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="al-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.coral}1F 0%, ${C.primary}12 55%, transparent 75%)`,
          }}
        />
        <div
          className="al-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.sage}12 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 max-w-sm animate-in fade-in slide-in-from-top-4 duration-200">
          <div
            className={`flex items-start gap-2.5 rounded-lg p-3.5 shadow-lg ring-1 ${
              toast.type === "danger"
                ? "bg-[#FFF5F4] text-[#A43F35] ring-red-200/70"
                : "bg-[#F4F9F6] text-primary ring-emerald-200/70"
            }`}
          >
            <IconChip
              color={toast.type === "danger" ? C.coral : C.sage}
              size={24}
            >
              {toast.type === "danger" ? (
                <ShieldCheck size={14} weight="fill" />
              ) : (
                <CheckCircle size={14} weight="fill" />
              )}
            </IconChip>
            <div className="flex-1 text-xs font-semibold leading-snug">
              {toast.message}
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Đóng thông báo"
              className="rounded-md p-1 transition-colors hover:bg-black/5 cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. Banner Trung tâm Cảnh báo (Chuẩn Banner Dashboard)    */}
      {/* ======================================================== */}
      <section
        className="al-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
        style={delay(0)}
      >
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-secondary/70 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] md:block"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary">
              <span className="relative flex h-2 w-2">
                <span className="al-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Bảo vệ tài khoản tự động
            </span>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Cảnh báo giao dịch &amp; Hạn mức chi tiêu
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              {loading ? (
                "Đang kiểm tra các giao dịch gần đây trên tài khoản của bạn..."
              ) : summaryStats.unresolved > 0 ? (
                <>
                  Bạn đang có{" "}
                  <strong className="text-[#A43F35]">
                    {summaryStats.unresolved} thông báo mới
                  </strong>{" "}
                  cần xác nhận để đảm bảo giao dịch đúng ý bạn.
                </>
              ) : (
                "Tài khoản của bạn hiện không có giao dịch bất thường nào cần xử lý."
              )}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={fetchAlerts}
              disabled={loading}
              className="al-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-60 md:text-sm cursor-pointer"
            >
              <ArrowsClockwise
                size={15}
                weight="bold"
                className={loading ? "animate-spin" : ""}
              />
              <span>Kiểm tra lại</span>
            </button>
            <Link
              href="/chat"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary md:text-sm"
            >
              Hỏi AI Assistant
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. 3 Thẻ tóm tắt (Đồng bộ 100% style thẻ Dashboard)      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Thẻ 1: Chờ xác nhận */}
        <div className={`al-rise ${card}`} style={delay(80)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.coral}>
              <BellRinging size={18} weight="fill" />
            </IconChip>
            <p className={label}>Cần xác nhận</p>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            {loading ? (
              <Skeleton className="h-7 w-20 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-[#A43F35] tabular-nums md:text-2xl">
                  {summaryStats.unresolved}
                </span>
                <span className="text-xs font-medium text-neutral-600">
                  thông báo mới
                </span>
              </>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            Bấm &ldquo;Là tôi&rdquo; hoặc &ldquo;Không phải tôi&rdquo; để phản
            hồi nhanh.
          </p>
        </div>

        {/* Thẻ 2: Mức độ ưu tiên cao */}
        <div className={`al-rise ${card}`} style={delay(150)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.yellow}>
              <ShieldWarning size={18} weight="fill" />
            </IconChip>
            <p className={label}>Lưu ý quan trọng</p>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            {loading ? (
              <Skeleton className="h-7 w-20 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {summaryStats.highPriority}
                </span>
                <span className="text-xs font-medium text-neutral-600">
                  giao dịch giá trị lớn
                </span>
              </>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            Các khoản chuyển tiền hoặc thanh toán vượt ngưỡng thường ngày.
          </p>
        </div>

        {/* Thẻ 3: Đã xử lý */}
        <div className={`al-rise ${card}`} style={delay(220)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.sage}>
              <ShieldCheck size={18} weight="fill" />
            </IconChip>
            <p className={label}>Đã kiểm tra xong</p>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            {loading ? (
              <Skeleton className="h-7 w-20 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-primary tabular-nums md:text-2xl">
                  {summaryStats.resolved}
                </span>
                <span className="text-xs font-medium text-neutral-600">
                  mục đã đóng
                </span>
              </>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            Hệ thống vẫn giám sát liên tục 24/7 trên mọi giao dịch.
          </p>
        </div>
      </div>

      {/* HIỂN THỊ LỖI NẾU API THẤT BẠI */}
      {error && (
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-red-50/90 p-3.5 text-red-800 ring-1 ring-red-200/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-xs">
            <IconChip color={C.coral} size={28}>
              <Warning size={15} weight="fill" />
            </IconChip>
            <div>
              <p className="font-bold">Chưa tải được danh sách cảnh báo</p>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchAlerts}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <ArrowsClockwise size={14} weight="bold" />
            <span>Tải lại</span>
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. Thanh lọc danh sách cảnh báo                          */}
      {/* ======================================================== */}
      <div
        className="al-rise flex flex-wrap items-center justify-between gap-2.5 rounded-lg bg-surface p-2.5 shadow-sm ring-1 ring-neutral-900/5"
        style={delay(290)}
      >
        <div className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto sm:w-auto">
          <div className="mr-1 hidden shrink-0 items-center gap-1.5 pl-1 text-xs font-bold text-neutral-600 md:flex">
            <Funnel size={14} weight="fill" style={{ color: C.primary }} />
            <span>Nhóm thông báo:</span>
          </div>

          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            const count = counts[tab.id];

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary font-bold text-white shadow-2xs"
                    : "bg-neutral-50 font-semibold text-neutral-700 ring-1 ring-neutral-900/5 hover:bg-secondary/70"
                }`}
              >
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-xs"
                  style={{
                    backgroundColor: isActive
                      ? "rgba(255,255,255,0.18)"
                      : tab.color,
                    color: isActive ? "#FFFFFF" : iconColorOn(tab.color),
                  }}
                >
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                <span
                  className={`rounded-xs px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-neutral-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="hidden pr-1 text-[11px] text-neutral-500 lg:inline">
          Hiển thị <strong>{filteredAlerts.length}</strong> thông báo
        </span>
      </div>

      {/* ======================================================== */}
      {/* 4. Danh sách chi tiết từng cảnh báo (Không viền màu)     */}
      {/* ======================================================== */}
      <div className="space-y-2.5">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={`alert-skel-${idx}`}
              className="flex flex-col items-start justify-between gap-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:flex-row md:items-center"
            >
              <div className="flex w-full flex-1 items-start gap-3">
                <Skeleton className="h-9 w-9 shrink-0 rounded-md" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3 w-44" />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Skeleton className="h-8 w-20 rounded-md" />
                <Skeleton className="h-8 w-28 rounded-md" />
              </div>
            </div>
          ))
        ) : filteredAlerts.length === 0 ? (
          <div className="al-rise space-y-2 rounded-lg bg-surface p-7 text-center shadow-sm ring-1 ring-neutral-900/5">
            <div className="mx-auto flex justify-center">
              <IconChip color={C.sage} size={40}>
                <CheckCircle size={22} weight="fill" />
              </IconChip>
            </div>
            <h3 className="text-sm font-bold text-neutral-900">
              Không có thông báo nào trong mục này
            </h3>
            <p className="mx-auto max-w-sm text-xs text-neutral-600">
              Mọi giao dịch và hạn mức chi tiêu của bạn đều đang ổn định.
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert, idx) => {
            const severityMeta = getSeverityMeta(alert.severity);
            const SeverityIcon = severityMeta.icon;
            const categoryMeta = getCategoryMeta(alert.type);
            const currentStatus = alertStatuses[alert.id] || "active";
            const isUnread = !alert.isRead && currentStatus === "active";

            return (
              <div
                key={alert.id}
                style={delay(340 + idx * 55)}
                className={`al-rise flex flex-col items-start justify-between gap-3 rounded-lg p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:flex-row md:items-center ${
                  isUnread ? "bg-surface" : "bg-surface/85 opacity-95"
                }`}
              >
                {/* Khối Trái */}
                <div className="flex w-full flex-1 items-start gap-3">
                  <IconChip color={severityMeta.chipColor} size={36}>
                    <SeverityIcon size={18} weight="fill" />
                  </IconChip>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {isUnread && (
                        <span
                          className="al-pulse h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: C.coral }}
                          title="Chưa xác nhận"
                        />
                      )}
                      <h3
                        className={`truncate text-xs tracking-tight md:text-sm ${
                          isUnread
                            ? "font-bold text-neutral-900"
                            : "font-semibold text-neutral-800"
                        }`}
                      >
                        {alert.title}
                      </h3>

                      <span className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-neutral-700">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: categoryMeta.color }}
                        />
                        {categoryMeta.label}
                      </span>

                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${severityMeta.badgeClass}`}
                      >
                        {severityMeta.label}
                      </span>
                    </div>

                    <p className="pr-2 text-xs leading-relaxed text-neutral-700">
                      {alert.message}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} weight="bold" />
                        {formatDateTime(alert.timestamp)}
                      </span>
                      <span className="text-neutral-300">•</span>
                      <span>
                        Đơn vị:{" "}
                        <strong className="text-neutral-800">
                          {alert.source}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Khối Phải: Hành động */}
                <div className="flex w-full shrink-0 items-center justify-end gap-2 border-t border-neutral-100 pt-2.5 md:w-auto md:border-none md:pt-0">
                  {alert.type === "fraud" && (
                    <>
                      {currentStatus === "active" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleConfirmMe(alert.id)}
                            className="inline-flex min-h-[32px] flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-neutral-800 ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary/70 md:flex-none cursor-pointer"
                          >
                            <CheckCircle
                              size={14}
                              weight="fill"
                              style={{ color: C.sage }}
                            />
                            <span>Là tôi</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReportFraud(alert.id)}
                            className="inline-flex min-h-[32px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#F5DEDA] px-3 py-1.5 text-xs font-bold text-[#A43F35] transition-colors hover:bg-red-200/70 md:flex-none cursor-pointer"
                          >
                            <ShieldWarning size={14} weight="fill" />
                            <span>Không phải tôi</span>
                          </button>
                        </>
                      )}

                      {currentStatus === "confirmed" && (
                        <div className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                          <CheckCircle size={14} weight="fill" />
                          <span>Đã xác nhận an toàn</span>
                        </div>
                      )}

                      {currentStatus === "reported" && (
                        <div className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md bg-red-50 px-3 py-1.5 text-xs font-bold text-[#A43F35]">
                          <ShieldCheck size={14} weight="fill" />
                          <span>Đã báo khóa giao dịch</span>
                        </div>
                      )}
                    </>
                  )}

                  {alert.type !== "fraud" && (
                    <Link
                      href={
                        alert.type === "budget" ? "/spending" : "/dashboard"
                      }
                      className="group/btn inline-flex min-h-[32px] flex-1 items-center justify-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white md:flex-none"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight
                        size={13}
                        weight="bold"
                        className="transition-transform group-hover/btn:translate-x-0.5"
                      />
                    </Link>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}