"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  TrendUp,
  TrendDown,
  Sparkle,
  ChartPieSlice,
  ChartBar,
  PiggyBank,
  CheckCircle,
  Warning,
  ForkKnife,
  ShoppingBag,
  Car,
  House,
  GameController,
  Lightning,
  Heartbeat,
  GraduationCap,
  Airplane,
  Tag,
  CaretRight,
  ArrowRight,
  CalendarBlank,
  ArrowsClockwise,
  Wallet,
  Crown,
  Receipt,
} from "@phosphor-icons/react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  apiClient,
  getToken,
  type SpendingSummaryResponse,
  type TransactionItem,
} from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";

// Hook kiểm tra client-mount tương thích React 19
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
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

const SPENDING_COLORS: string[] = [
  C.primary,
  C.blue,
  C.yellow,
  C.sage,
  C.coral,
  C.bronze,
  C.teal,
  C.slate,
];

// CSS chuyển động đồng bộ với Dashboard + loang màu nền hệ thống
const SPENDING_CSS = `
@keyframes sp-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes sp-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes sp-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes sp-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.sp-rise { opacity: 0; animation: sp-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.sp-ring { animation: sp-ring 2s ease-out infinite; }
.sp-glow { animation: sp-glow 7.5s ease-in-out infinite; }
.sp-btn { position: relative; overflow: hidden; }
.sp-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.sp-btn:hover::after { animation: sp-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .sp-rise { opacity: 1; animation: none; }
  .sp-ring, .sp-glow { animation: none; }
  .sp-btn:hover::after { animation: none; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;

const delay = (ms: number) =>
  ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

// Nền vàng sáng thì icon dùng màu tối cho dễ đọc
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

// Hiệu ứng đếm số mượt mà giống Dashboard
function useCountUp(target: number, duration = 1100) {
  const [value, setValue] = useState(0);
  const fromRef = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fromRef.current = target;
      setValue(target);
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const v = from + (target - from) * (1 - Math.pow(1 - p, 3));
      fromRef.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

// Bật sau render đầu tiên để thanh tiến độ trượt từ 0 lên
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}

// Ánh xạ icon theo tên danh mục từ Backend
function CategoryIcon({
  categoryName,
  size = 16,
}: {
  categoryName: string;
  size?: number;
}) {
  const lower = categoryName.toLowerCase();
  const props = { size, weight: "fill" as const };
  if (lower.includes("ăn") || lower.includes("cà phê") || lower.includes("ẩm thực"))
    return <ForkKnife {...props} />;
  if (lower.includes("mua") || lower.includes("siêu thị") || lower.includes("cửa hàng"))
    return <ShoppingBag {...props} />;
  if (lower.includes("di chuyển") || lower.includes("xăng") || lower.includes("xe"))
    return <Car {...props} />;
  if (lower.includes("nhà") || lower.includes("căn hộ") || lower.includes("chuyển tiền"))
    return <House {...props} />;
  if (lower.includes("giải trí") || lower.includes("phim"))
    return <GameController {...props} />;
  if (lower.includes("hóa đơn") || lower.includes("điện") || lower.includes("tiện ích"))
    return <Lightning {...props} />;
  if (lower.includes("sức khỏe") || lower.includes("y tế"))
    return <Heartbeat {...props} />;
  if (lower.includes("học") || lower.includes("giáo dục"))
    return <GraduationCap {...props} />;
  if (lower.includes("du lịch")) return <Airplane {...props} />;
  return <Tag {...props} />;
}

// Hạn mức tham khảo mặc định cho từng danh mục (VND)
const DEFAULT_CATEGORY_BUDGET = 5000000;

export default function SpendingPage() {
  const isMounted = useIsClient();
  const ready = useReady();

  // Mặc định tháng 2026-11 khớp với dữ liệu seed Backend
  const [selectedDate, setSelectedDate] = useState<string>("2026-11-15");

  const [summary, setSummary] = useState<SpendingSummaryResponse | null>(null);
  const [prevSummary, setPrevSummary] =
    useState<SpendingSummaryResponse | null>(null);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Danh mục đang rê chuột vào trên biểu đồ tròn / danh sách
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
  };

  const currentMonthString = useMemo(() => {
    return selectedDate.substring(0, 7); // YYYY-MM
  }, [selectedDate]);

  const prevMonthString = useMemo(() => {
    const [year, month] = currentMonthString.split("-").map(Number);
    let prevY = year;
    let prevM = month - 1;
    if (prevM === 0) {
      prevM = 12;
      prevY -= 1;
    }
    return `${prevY}-${prevM.toString().padStart(2, "0")}`;
  }, [currentMonthString]);

  // Gọi API thật từ Backend
  const fetchSpendingData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = getToken() || undefined;
      const [currRes, prevRes, txRes] = await Promise.all([
        apiClient.getSpendingSummary(currentMonthString, token),
        apiClient.getSpendingSummary(prevMonthString, token).catch(() => null),
        apiClient.getTransactions(token, { limit: 100 }).catch(() => []),
      ]);
      setSummary(currRes);
      setPrevSummary(prevRes);
      setTransactions(txRes);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể tải báo cáo chi tiêu từ máy chủ.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [currentMonthString, prevMonthString]);

  useEffect(() => {
    let cancelled = false;
    const token = getToken() || undefined;

    Promise.all([
      apiClient.getSpendingSummary(currentMonthString, token),
      apiClient.getSpendingSummary(prevMonthString, token).catch(() => null),
      apiClient.getTransactions(token, { limit: 100 }).catch(() => []),
    ])
      .then(([currRes, prevRes, txRes]) => {
        if (!cancelled) {
          setSummary(currRes);
          setPrevSummary(prevRes);
          setTransactions(txRes);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Không thể tải báo cáo chi tiêu từ máy chủ.";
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
  }, [currentMonthString, prevMonthString]);

  const currentTotal = summary?.total ?? 0;
  const prevTotal = prevSummary?.total ?? 0;
  const changePercentage =
    prevTotal === 0 ? 0 : ((currentTotal - prevTotal) / prevTotal) * 100;
  const categories = useMemo(() => summary?.categories ?? [], [summary]);
  const topCategory = categories.length > 0 ? categories[0] : null;

  // Dữ liệu biểu đồ tròn (Donut)
  const donutChartData = useMemo(() => {
    return categories.map((item, index) => ({
      category: item.category,
      name: item.category,
      value: item.amount,
      percentage: item.percentage,
      color: SPENDING_COLORS[index % SPENDING_COLORS.length],
    }));
  }, [categories]);

  const hoveredItem = hoverIdx !== null ? donutChartData[hoverIdx] : null;

  // Dữ liệu biểu đồ cột theo ngày từ giao dịch DEBIT trong tháng
  const dailyTrendData = useMemo(() => {
    const dayMap: Record<string, number> = {};
    transactions.forEach((tx) => {
      if (
        tx.type === "DEBIT" &&
        tx.transaction_date &&
        tx.transaction_date.startsWith(currentMonthString)
      ) {
        const dayKey = tx.transaction_date.slice(0, 10); // YYYY-MM-DD
        dayMap[dayKey] = (dayMap[dayKey] || 0) + tx.amount;
      }
    });

    return Object.entries(dayMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, amount]) => ({
        date,
        day: `${date.slice(8, 10)}/${date.slice(5, 7)}`,
        amount,
        amountInMillion: Number((amount / 1000000).toFixed(2)),
      }));
  }, [transactions, currentMonthString]);

  // Thống kê ngày tiêu nhiều nhất và trung bình/ngày
  const dailyStats = useMemo(() => {
    if (dailyTrendData.length === 0) {
      return { peakDay: null, avgDaily: 0 };
    }
    const peak = dailyTrendData.reduce((a, b) => (b.amount > a.amount ? b : a));
    const totalDayAmount = dailyTrendData.reduce((s, d) => s + d.amount, 0);
    return {
      peakDay: peak,
      avgDaily: totalDayAmount / dailyTrendData.length,
    };
  }, [dailyTrendData]);

  // Danh sách theo dõi hạn mức chi tiêu theo từng danh mục từ API
  const categoryBudgets = useMemo(() => {
    return categories.map((cat, idx) => {
      const limitAmount = cat.category.toLowerCase().includes("chuyển tiền")
        ? 20000000
        : DEFAULT_CATEGORY_BUDGET;
      const percentage = limitAmount > 0 ? (cat.amount / limitAmount) * 100 : 0;
      const remaining = limitAmount - cat.amount;
      return {
        id: `cat-${idx}`,
        name: cat.category,
        spent: cat.amount,
        limitAmount,
        percentage,
        remaining,
        color: SPENDING_COLORS[idx % SPENDING_COLORS.length],
      };
    });
  }, [categories]);

  const totalBudgetLimit = useMemo(
    () => categoryBudgets.reduce((sum, b) => sum + b.limitAmount, 0),
    [categoryBudgets]
  );

  const budgetUsagePercent =
    totalBudgetLimit > 0
      ? Math.min(100, Math.round((currentTotal / totalBudgetLimit) * 100))
      : 0;

  // Số đếm chạy mượt
  const totalShown = useCountUp(loading ? 0 : currentTotal);

  // Class thẻ chuẩn đồng bộ 100% với Dashboard (không viền màu)
  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label =
    "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  const monthLabel = `${currentMonthString.slice(5, 7)}/${currentMonthString.slice(0, 4)}`;

  return (
    <div className="relative space-y-3">
      <style>{SPENDING_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="sp-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.sage}22 0%, ${C.primary}10 55%, transparent 75%)`,
          }}
        />
        <div
          className="sp-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.blue}0D 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* ======================================================== */}
      {/* 1. Banner Tổng quan Chi tiêu (Chuẩn Banner Dashboard)    */}
      {/* ======================================================== */}
      <section
        className="sp-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
        style={delay(0)}
      >
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-secondary/70 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] md:block"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="sp-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Sổ chi tiêu tháng {monthLabel}
              </span>

              {/* Bộ chọn mốc ngày */}
              <label
                htmlFor="calendar-picker"
                className="inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-neutral-800 ring-1 ring-neutral-900/10 transition-colors focus-within:ring-2 focus-within:ring-primary cursor-pointer"
              >
                <CalendarBlank
                  size={13}
                  weight="fill"
                  style={{ color: C.teal }}
                />
                <input
                  id="calendar-picker"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-[110px] cursor-pointer bg-transparent text-[11px] font-bold text-neutral-900 focus:outline-none"
                />
              </label>
            </div>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Tổng hợp các khoản đã tiêu trong tháng
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              {loading ? (
                "Đang lấy số liệu giao dịch từ tài khoản của bạn..."
              ) : topCategory ? (
                <>
                  Khoản chiếm nhiều tiền nhất tháng này là{" "}
                  <strong className="text-primary">{topCategory.category}</strong>{" "}
                  ({topCategory.percentage.toFixed(1)}% tổng chi).
                </>
              ) : (
                "Chưa ghi nhận giao dịch chi tiêu nào trong khoảng thời gian này."
              )}
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/chat"
              className="sp-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-600 md:text-sm"
            >
              Hỏi AI Assistant
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/transactions"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary md:text-sm"
            >
              Xem giao dịch
            </Link>
          </div>
        </div>
      </section>

      {/* Thông báo lỗi nếu tải API thất bại */}
      {error && (
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-red-50/90 p-3.5 text-red-800 ring-1 ring-red-200/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-xs">
            <IconChip color={C.coral} size={28}>
              <Warning size={15} weight="fill" />
            </IconChip>
            <div>
              <p className="font-bold">Chưa tải được dữ liệu chi tiêu</p>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchSpendingData}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <ArrowsClockwise size={14} weight="bold" />
            <span>Tải lại</span>
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. 3 Thẻ tóm tắt (Đồng bộ 100% style thẻ Dashboard)      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Thẻ 1: Tổng chi tiêu tháng */}
        <div className={`sp-rise ${card}`} style={delay(80)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.primary}>
              <Wallet size={18} weight="fill" />
            </IconChip>
            <p className={label}>Tổng tiền đã chi</p>
          </div>

          <div className="mt-2 flex items-baseline gap-1">
            {loading ? (
              <Skeleton className="h-7 w-36 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-primary tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(Math.round(totalShown))}
                </span>
                <span className="text-xs font-semibold text-neutral-700">₫</span>
              </>
            )}
          </div>

          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-sm bg-neutral-200">
              <div
                className="h-full rounded-sm"
                style={{
                  width: ready && !loading ? `${budgetUsagePercent}%` : "0%",
                  backgroundColor: C.primary,
                  transition: "width 1.2s cubic-bezier(.22,.61,.36,1) .3s",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-600">
              <span>Đã dùng {budgetUsagePercent}% tổng hạn mức</span>
              <span className="text-neutral-500">Tháng {monthLabel}</span>
            </div>
          </div>
        </div>

        {/* Thẻ 2: So với tháng trước */}
        <div className={`sp-rise ${card}`} style={delay(150)}>
          <div className="flex items-center gap-2">
            <IconChip color={changePercentage >= 0 ? C.coral : C.sage}>
              {changePercentage >= 0 ? (
                <TrendUp size={18} weight="bold" />
              ) : (
                <TrendDown size={18} weight="bold" />
              )}
            </IconChip>
            <p className={label}>So với tháng trước</p>
          </div>

          <div className="mt-2">
            {loading ? (
              <Skeleton className="h-7 w-28 rounded-md" />
            ) : (
              <div className="flex items-baseline gap-2">
                <span
                  className="text-xl font-bold tracking-tight tabular-nums md:text-2xl"
                  style={{
                    color: changePercentage >= 0 ? "#A43F35" : C.primary,
                  }}
                >
                  {changePercentage >= 0
                    ? `+${changePercentage.toFixed(1)}%`
                    : `${changePercentage.toFixed(1)}%`}
                </span>
                <span className="text-xs font-medium text-neutral-600">
                  {changePercentage >= 0 ? "tiêu nhiều hơn" : "tiết kiệm hơn"}
                </span>
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-600">
            <span>
              Tháng {prevMonthString.slice(5, 7)}/{prevMonthString.slice(0, 4)}:{" "}
              <strong className="text-neutral-800">
                {formatCurrency(prevTotal)}
              </strong>
            </span>
          </div>
        </div>

        {/* Thẻ 3: Khoản chi lớn nhất */}
        <div className={`sp-rise ${card}`} style={delay(220)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.yellow}>
              <Crown size={18} weight="fill" />
            </IconChip>
            <p className={label}>Khoản chi lớn nhất</p>
          </div>

          <div className="mt-2">
            {loading ? (
              <div className="space-y-1.5">
                <Skeleton className="h-5 w-32 rounded-md" />
                <Skeleton className="h-4 w-24 rounded-md" />
              </div>
            ) : topCategory ? (
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-base font-bold text-neutral-900">
                  {topCategory.category}
                </p>
                <p className="shrink-0 text-sm font-bold text-primary tabular-nums">
                  {formatCurrency(topCategory.amount)}
                </p>
              </div>
            ) : (
              <p className="text-sm font-semibold text-neutral-500">
                Chưa có dữ liệu
              </p>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            {topCategory
              ? `Chiếm ${topCategory.percentage.toFixed(1)}% tổng số tiền đã tiêu`
              : "Chọn tháng khác để xem chi tiết"}
          </p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. Biểu đồ Phân bổ & Biểu đồ Xu hướng theo ngày          */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Biểu đồ tròn: Phân bổ chi tiêu */}
        <section
          className="sp-rise flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
          style={delay(290)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.coral}>
                <ChartPieSlice size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">
                  Tiền đi vào những khoản nào
                </h3>
                <p className="text-[11px] text-neutral-600">
                  Rê chuột vào từng mục để xem tỷ lệ chi tiết
                </p>
              </div>
            </div>
            <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary">
              {donutChartData.length} danh mục
            </span>
          </div>

          {loading ? (
            <div className="mt-3 grid grid-cols-1 items-center gap-3 py-3 sm:grid-cols-2">
              <Skeleton className="mx-auto h-36 w-36 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
                <Skeleton className="h-3.5 w-4/5" />
                <Skeleton className="h-3.5 w-3/4" />
              </div>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-1 items-center gap-3 md:grid-cols-2">
              <div className="relative flex h-[190px] w-full items-center justify-center">
                {isMounted && donutChartData.length > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <RechartsTooltip
                          formatter={(value: unknown, name: unknown) => [
                            formatCurrency(Number(value || 0)),
                            String(name || ""),
                          ]}
                          contentStyle={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            border: "1px solid #E1E7E2",
                            boxShadow: "0 4px 12px rgba(22, 32, 28, 0.08)",
                            fontSize: "12px",
                            fontWeight: 500,
                          }}
                        />
                        <Pie
                          data={donutChartData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={76}
                          paddingAngle={3}
                          stroke="#FFFFFF"
                          strokeWidth={2}
                          animationDuration={1100}
                          onMouseEnter={(_: unknown, idx: number) =>
                            setHoverIdx(idx)
                          }
                          onMouseLeave={() => setHoverIdx(null)}
                        >
                          {donutChartData.map((entry, idx) => (
                            <Cell
                              key={`donut-${entry.category}-${idx}`}
                              fill={entry.color}
                              fillOpacity={
                                hoverIdx === null || hoverIdx === idx ? 1 : 0.35
                              }
                              style={{
                                transition: "fill-opacity .2s ease",
                                cursor: "pointer",
                              }}
                            />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>

                    {/* Chữ giữa tâm biểu đồ */}
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
                      {hoveredItem ? (
                        <>
                          <span className="max-w-full truncate text-[11px] font-medium text-neutral-700">
                            {hoveredItem.name}
                          </span>
                          <span className="text-sm font-bold tracking-tight text-neutral-900">
                            {hoveredItem.percentage.toFixed(1)}%
                          </span>
                          <span className="text-[10px] text-neutral-500">
                            {formatCurrency(hoveredItem.value)}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-[11px] font-medium text-neutral-700">
                            Tổng cộng
                          </span>
                          <span className="text-sm font-bold tracking-tight text-neutral-900">
                            {currentTotal > 0
                              ? (currentTotal / 1000000).toFixed(1) + " tr"
                              : "0 ₫"}
                          </span>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="text-center text-xs text-neutral-500">
                    Chưa có dữ liệu biểu đồ
                  </div>
                )}
              </div>

              {/* Danh sách tỷ lệ bên phải */}
              <div className="no-scrollbar max-h-[190px] space-y-1.5 overflow-y-auto pr-1">
                {donutChartData.map((item, idx) => (
                  <div
                    key={item.category}
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                    className="flex items-center justify-between rounded-md px-2 py-1.5 text-xs transition-colors hover:bg-neutral-50"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate font-semibold text-neutral-800">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[11px] text-neutral-500">
                        {formatCurrency(item.value)}
                      </span>
                      <span className="min-w-[36px] text-right text-[11px] font-bold text-neutral-900">
                        {item.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
                {donutChartData.length === 0 && (
                  <div className="py-6 text-center text-xs text-neutral-500">
                    Không có khoản chi nào trong tháng này
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
            <div className="flex items-center gap-2">
              <IconChip color={C.primary} size={22}>
                <Sparkle size={12} weight="fill" />
              </IconChip>
              <span>
                {topCategory ? (
                  <>
                    <strong>{topCategory.category}</strong> đang dẫn đầu mức chi
                    tháng này.
                  </>
                ) : (
                  "Chưa có dữ liệu so sánh trong tháng."
                )}
              </span>
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              Tự động phân nhóm
            </span>
          </div>
        </section>

        {/* Biểu đồ cột: Xu hướng chi tiêu theo ngày */}
        <section
          className="sp-rise flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
          style={delay(360)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.teal}>
                <ChartBar size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">
                  Chi tiêu từng ngày trong tháng
                </h3>
                <p className="text-[11px] text-neutral-600">
                  Ngày nào phát sinh giao dịch nhiều nhất
                </p>
              </div>
            </div>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
              T{monthLabel}
            </span>
          </div>

          <div className="mt-3 h-[165px] w-full">
            {loading || !isMounted ? (
              <Skeleton className="h-full w-full rounded-md" />
            ) : dailyTrendData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dailyTrendData}
                  margin={{ top: 10, right: 6, left: -22, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#EDF1EE"
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#5E6662", fontSize: 10 }}
                    tickLine={false}
                    axisLine={{ stroke: "#E1E7E2" }}
                  />
                  <YAxis
                    tick={{ fill: "#5E6662", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `${val} tr`}
                  />
                  <RechartsTooltip
                    formatter={(val: unknown) => [
                      formatCurrency(Number(val || 0) * 1000000),
                      "Đã chi",
                    ]}
                    labelFormatter={(label) => `Ngày ${label}`}
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "8px",
                      border: "1px solid #E1E7E2",
                      boxShadow: "0 4px 12px rgba(22, 32, 28, 0.08)",
                      fontSize: "12px",
                      fontWeight: 500,
                    }}
                  />
                  <Bar
                    dataKey="amountInMillion"
                    fill={C.primary}
                    radius={[3, 3, 0, 0]}
                    maxBarSize={34}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-neutral-500">
                Chưa có giao dịch chi tiêu phát sinh trong tháng này
              </div>
            )}
          </div>

          {/* 2 chỉ số phụ dưới biểu đồ cột (nền sạch, không viền) */}
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-md bg-neutral-50 p-2">
              <div className="flex items-center gap-1.5">
                <IconChip color={C.coral} size={20}>
                  <Receipt size={12} weight="fill" />
                </IconChip>
                <span className="text-[11px] text-neutral-600">
                  Ngày chi cao nhất
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-neutral-900">
                {dailyStats.peakDay
                  ? `${dailyStats.peakDay.day} • ${formatCurrency(dailyStats.peakDay.amount)}`
                  : "Chưa có"}
              </p>
            </div>
            <div className="rounded-md bg-neutral-50 p-2">
              <div className="flex items-center gap-1.5">
                <IconChip color={C.blue} size={20}>
                  <CalendarBlank size={12} weight="fill" />
                </IconChip>
                <span className="text-[11px] text-neutral-600">
                  Trung bình mỗi ngày
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-neutral-900">
                {dailyStats.avgDaily > 0
                  ? formatCurrency(dailyStats.avgDaily)
                  : "0 ₫"}
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
            <span>
              Có giao dịch trong{" "}
              <strong className="text-neutral-900">
                {dailyTrendData.length} ngày
              </strong>
            </span>
            <span className="text-[11px] text-neutral-500">
              Đơn vị: Triệu VNĐ
            </span>
          </div>
        </section>
      </div>

      {/* ======================================================== */}
      {/* 4. Tình trạng ngân sách theo từng danh mục                */}
      {/* ======================================================== */}
      <section
        className="sp-rise rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
        style={delay(430)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <IconChip color={C.sage}>
              <PiggyBank size={18} weight="fill" />
            </IconChip>
            <div>
              <h3 className="text-sm font-bold text-neutral-900">
                Theo dõi hạn mức từng nhóm
              </h3>
              <p className="text-[11px] text-neutral-600">
                Kiểm tra xem nhóm nào sắp chạm mức dự kiến của tháng
              </p>
            </div>
          </div>
          <Link
            href="/settings"
            className="group/link inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            Sửa hạn mức
            <CaretRight
              size={13}
              className="transition-transform group-hover/link:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-2 divide-y divide-neutral-100">
          {loading ? (
            <div className="space-y-3 py-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Skeleton className="h-8 w-8 rounded-md" />
                      <div className="space-y-1">
                        <Skeleton className="h-3.5 w-36" />
                        <Skeleton className="h-3 w-28" />
                      </div>
                    </div>
                    <Skeleton className="h-5 w-24" />
                  </div>
                  <Skeleton className="h-1.5 w-full rounded-sm" />
                </div>
              ))}
            </div>
          ) : categoryBudgets.length === 0 ? (
            <div className="py-6 text-center text-xs text-neutral-500">
              Chưa phát sinh khoản chi nào trong tháng {monthLabel}.
            </div>
          ) : (
            categoryBudgets.map((item, idx) => {
              const isDanger = item.percentage >= 100;
              const isWarning = item.percentage >= 80 && item.percentage < 100;

              let barColor: string = C.primary;
              let statusBadge = (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  <CheckCircle size={12} weight="fill" />
                  Trong hạn mức ({item.percentage.toFixed(0)}%)
                </span>
              );

              if (isDanger) {
                barColor = "#A43F35";
                statusBadge = (
                  <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-[#A43F35]">
                    <Warning size={12} weight="fill" />
                    Vượt mức ({item.percentage.toFixed(0)}%)
                  </span>
                );
              } else if (isWarning) {
                barColor = C.bronze;
                statusBadge = (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-[#93661B]">
                    <Warning size={12} weight="fill" />
                    Sắp chạm mức ({item.percentage.toFixed(0)}%)
                  </span>
                );
              }

              return (
                <div
                  key={item.id}
                  className="-mx-2 space-y-1.5 rounded-md px-2 py-2.5 transition-colors hover:bg-neutral-50/80"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <IconChip color={item.color} size={32}>
                        <CategoryIcon categoryName={item.name} size={16} />
                      </IconChip>
                      <div className="min-w-0">
                        <h4 className="truncate text-xs font-bold text-neutral-900 md:text-sm">
                          {item.name}
                        </h4>
                        <p className="truncate text-[11px] text-neutral-600">
                          Mức dự kiến:{" "}
                          <strong className="text-neutral-800">
                            {formatCurrency(item.limitAmount)}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <div className="text-right leading-tight">
                        <span className="text-xs font-bold text-neutral-900 tabular-nums md:text-sm">
                          {formatCurrency(item.spent)}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-neutral-500">
                          {item.remaining >= 0
                            ? `Còn lại ${formatCurrency(item.remaining)}`
                            : `Vượt ${formatCurrency(Math.abs(item.remaining))}`}
                        </span>
                      </div>
                      {statusBadge}
                    </div>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-sm bg-neutral-200/80">
                    <div
                      className="h-full rounded-sm"
                      style={{
                        width: ready
                          ? `${Math.min(100, Math.max(4, item.percentage))}%`
                          : "0%",
                        backgroundColor: barColor,
                        transition: `width 1s cubic-bezier(.22,.61,.36,1) ${0.2 + idx * 0.08}s`,
                      }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}