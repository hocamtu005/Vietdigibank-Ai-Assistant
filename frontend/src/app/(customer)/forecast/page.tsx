"use client";

import React, {
  useSyncExternalStore,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import Link from "next/link";
import {
  TrendUp,
  TrendDown,
  CalendarCheck,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ForkKnife,
  ShoppingBag,
  Receipt,
  Car,
  FilmSlate,
  Heartbeat,
  Info,
  ClockAfternoon,
  ChatCircleDots,
  WarningCircle,
  ArrowsClockwise,
  ChartLineUp,
  Lightbulb,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  apiClient,
  getToken,
  type CashflowForecastResponse,
  type ForecastDataPoint,
} from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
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

// CSS chuyển động đồng bộ với Dashboard + loang màu nền hệ thống
const FORECAST_CSS = `
@keyframes fc-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes fc-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes fc-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes fc-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.fc-rise { opacity: 0; animation: fc-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.fc-ring { animation: fc-ring 2s ease-out infinite; }
.fc-glow { animation: fc-glow 7.5s ease-in-out infinite; }
.fc-btn { position: relative; overflow: hidden; }
.fc-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.fc-btn:hover::after { animation: fc-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .fc-rise { opacity: 1; animation: none; }
  .fc-ring, .fc-glow { animation: none; }
  .fc-btn:hover::after { animation: none; }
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

// Hiệu ứng đếm số mượt mà giống Dashboard
function useCountUp(target: number, duration = 950) {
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

// Format VND tiền tệ
function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
}

// Format số tiền rút gọn dạng triệu VND
function formatMillions(amount: number): string {
  return `${(amount / 1_000_000).toFixed(1)} tr ₫`;
}

type CategoryIconType = React.ComponentType<{
  size?: number | string;
  weight?: "regular" | "bold" | "fill" | "duotone";
  className?: string;
}>;

const CATEGORY_META_MAP: Record<
  string,
  { icon: CategoryIconType; color: string }
> = {
  fnb: { icon: ForkKnife, color: C.coral },
  shopping: { icon: ShoppingBag, color: C.blue },
  bills: { icon: Receipt, color: C.bronze },
  transport: { icon: Car, color: C.teal },
  entertainment: { icon: FilmSlate, color: C.yellow },
  health: { icon: Heartbeat, color: C.sage },
};

// Custom Tooltip cho Forecast Chart
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ForecastDataPoint;
  }>;
  modelLabel?: string;
}

function ForecastTooltip({ active, payload, modelLabel }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="min-w-[215px] space-y-1.5 rounded-lg bg-surface p-3 text-xs shadow-lg ring-1 ring-neutral-900/10">
        <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-1.5 font-bold text-neutral-900">
          <span>{item.timeLabel}</span>
          <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary">
            {modelLabel || "Prophet"}
          </span>
        </div>
        <div>
          <div className="text-[11px] text-neutral-500">Số dư ước tính:</div>
          <div className="text-sm font-extrabold text-primary tabular-nums">
            {formatVND(item.predicted)}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-md bg-neutral-50 p-2 text-[11px] text-neutral-600">
          <div>
            <span className="block text-[10px] text-neutral-500">
              Mức thấp nhất
            </span>
            <span className="font-bold text-neutral-800 tabular-nums">
              {formatMillions(item.lower)}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-neutral-500">
              Mức cao nhất
            </span>
            <span className="font-bold text-neutral-800 tabular-nums">
              {formatMillions(item.upper)}
            </span>
          </div>
        </div>
        {item.note && (
          <div className="pt-0.5 text-[11px] text-neutral-600">{item.note}</div>
        )}
      </div>
    );
  }
  return null;
}

export default function ForecastPage() {
  const isClient = useIsClient();
  const { user } = useAuth();
  const [selectedConfidence, setSelectedConfidence] = useState<"90" | "95">("90");
  const [forecastData, setForecastData] =
    useState<CashflowForecastResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [reloadTick, setReloadTick] = useState<number>(0);

  const loadForecast = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    let cancelled = false;

    const run = async () => {
      try {
        const token = getToken();
        const targetUserId = user?.username || user?.id || "customer";
        const res = await apiClient.getCashflowForecast(
          targetUserId,
          Number(selectedConfidence),
          token
        );
        if (!cancelled) {
          setForecastData(res);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error
              ? err.message
              : "Chưa tải được dữ liệu dự báo dòng tiền.";
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [isClient, selectedConfidence, user, reloadTick]);

  const currentBalance = forecastData?.current_balance ?? 0;
  const projectedEndMonth = forecastData?.projected_end_balance ?? 0;
  const netDifference = forecastData?.net_difference ?? 0;
  const percentChange = (forecastData?.percent_change ?? 0).toFixed(1);
  const isPositive = netDifference >= 0;

  const projectedShown = useCountUp(loading ? 0 : projectedEndMonth);
  const currentShown = useCountUp(loading ? 0 : currentBalance);

  const chartSeries = forecastData?.forecast ?? [];
  const categoryForecast = forecastData?.category_forecast ?? [];

  const totalForecastExpense =
    forecastData?.projected_expense_30d ??
    categoryForecast.reduce((sum, item) => sum + item.forecastAmount, 0);
  const totalLastMonthExpense = categoryForecast.reduce(
    (sum, item) => sum + item.lastMonthAmount,
    0
  );
  const expenseChangePercent =
    totalLastMonthExpense > 0
      ? (
          ((totalForecastExpense - totalLastMonthExpense) /
            totalLastMonthExpense) *
          100
        ).toFixed(1)
      : "0.0";

  // Class thẻ chuẩn đồng bộ 100% với Dashboard (không viền màu)
  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label =
    "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  return (
    <div className="relative space-y-3">
      <style>{FORECAST_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="fc-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.sage}22 0%, ${C.primary}12 55%, transparent 75%)`,
          }}
        />
        <div
          className="fc-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.blue}0D 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* ======================================================== */}
      {/* 1. Banner Dự báo Dòng tiền 30 ngày (Chuẩn Dashboard)     */}
      {/* ======================================================== */}
      <section
        className="fc-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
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
                <span className="fc-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Ước tính dòng tiền 30 ngày
            </span>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Theo dõi biến động số dư trong tháng tới
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              Ước tính số dư tài khoản sau 30 ngày nữa kèm khoảng dao động dựa
              trên nhịp thu nhập và thói quen chi tiêu gần đây.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={loadForecast}
              disabled={loading}
              className="fc-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-60 md:text-sm cursor-pointer"
            >
              <ArrowsClockwise
                size={15}
                weight="bold"
                className={loading ? "animate-spin" : ""}
              />
              <span>{loading ? "Đang tính..." : "Cập nhật"}</span>
            </button>
            <Link
              href="/spending"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary md:text-sm"
            >
              Sổ chi tiêu
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* Trạng thái Lỗi                                           */}
      {/* ======================================================== */}
      {error && (
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-red-50/90 p-3.5 text-red-800 ring-1 ring-red-200/70 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <IconChip color={C.coral} size={28}>
              <WarningCircle size={15} weight="fill" />
            </IconChip>
            <div className="text-xs">
              <p className="font-bold">Chưa tải được bảng dự báo dòng tiền</p>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadForecast}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <ArrowsClockwise size={14} weight="bold" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* Trạng thái Loading Skeleton                              */}
      {/* ======================================================== */}
      {loading && !forecastData ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="space-y-2 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
              >
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-3.5 w-28" />
                </div>
                <Skeleton className="h-7 w-40 rounded-md" />
                <Skeleton className="h-3 w-28" />
              </div>
            ))}
          </div>
          <div className="space-y-2.5 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
            <Skeleton className="h-5 w-56 rounded-md" />
            <Skeleton className="h-[220px] w-full rounded-md" />
          </div>
        </div>
      ) : (
        <>
          {/* ======================================================== */}
          {/* 2. 3 Thẻ tóm tắt (Đồng bộ 100% style thẻ Dashboard)      */}
          {/* ======================================================== */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Thẻ 1: Số dư dự kiến sau 30 ngày */}
            <div className={`fc-rise ${card}`} style={delay(80)}>
              <div className="flex items-center gap-2">
                <IconChip color={isPositive ? C.primary : C.coral}>
                  {isPositive ? (
                    <TrendUp size={18} weight="fill" />
                  ) : (
                    <TrendDown size={18} weight="fill" />
                  )}
                </IconChip>
                <p className={label}>Dự kiến sau 30 ngày</p>
              </div>

              <div className="mt-2 flex items-baseline gap-1">
                <span
                  className={`text-xl font-bold tracking-tight tabular-nums md:text-2xl ${
                    isPositive ? "text-primary" : "text-danger"
                  }`}
                >
                  {new Intl.NumberFormat("vi-VN").format(
                    Math.round(projectedShown)
                  )}
                </span>
                <span className="text-xs font-semibold text-neutral-700">₫</span>
              </div>

              <div className="mt-2 text-[11px]">
                {isPositive ? (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                    <ArrowUpRight size={12} weight="bold" /> +
                    {formatVND(netDifference)} (+{percentChange}%)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-red-50 px-2 py-0.5 font-semibold text-danger">
                    <ArrowDownRight size={12} weight="bold" />{" "}
                    {formatVND(netDifference)} ({percentChange}%)
                  </span>
                )}
              </div>
            </div>

            {/* Thẻ 2: Số dư hiện tại */}
            <div className={`fc-rise ${card}`} style={delay(150)}>
              <div className="flex items-center gap-2">
                <IconChip color={C.blue}>
                  <Wallet size={18} weight="fill" />
                </IconChip>
                <p className={label}>Số dư hiện tại</p>
              </div>

              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(
                    Math.round(currentShown)
                  )}
                </span>
                <span className="text-xs font-semibold text-neutral-700">₫</span>
              </div>

              <p className="mt-2 text-[11px] text-neutral-600">
                Tài khoản thanh toán{" "}
                <strong className="text-neutral-800">
                  {forecastData?.account_number || "1049283741"}
                </strong>
              </p>
            </div>

            {/* Thẻ 3: Dự kiến thu / chi 30 ngày */}
            <div className={`fc-rise ${card}`} style={delay(220)}>
              <div className="flex items-center gap-2">
                <IconChip color={C.teal}>
                  <CalendarCheck size={18} weight="fill" />
                </IconChip>
                <p className={label}>Thu &amp; Chi 30 ngày tới</p>
              </div>

              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-600">Tiền vào dự kiến:</span>
                  <span className="font-bold text-primary tabular-nums">
                    +{formatMillions(forecastData?.projected_income_30d ?? 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-600">Tiền ra dự kiến:</span>
                  <span className="font-bold text-neutral-800 tabular-nums">
                    -{formatMillions(totalForecastExpense)}
                  </span>
                </div>
              </div>

              <p className="mt-1.5 text-[11px] text-neutral-500">
                Tổng hợp từ các khoản thu chi định kỳ
              </p>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 3. Biểu đồ Dự báo Dòng tiền 30 ngày (Không viền màu)      */}
          {/* ======================================================== */}
          <section
            className="fc-rise space-y-2.5 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
            style={delay(290)}
          >
            <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <IconChip color={C.primary}>
                  <ChartLineUp size={18} weight="fill" />
                </IconChip>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                    Biểu đồ biến động số dư 30 ngày tới
                  </h3>
                  <p className="text-[11px] text-neutral-600">
                    Đường đậm là mức dự báo trung bình, vùng nhạt là biên độ
                    dao động có thể xảy ra
                  </p>
                </div>
              </div>

              {/* Bộ chọn mức độ tin cậy */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600">
                  <SlidersHorizontal size={13} />
                  Độ tin cậy:
                </span>
                <div className="inline-flex rounded-md bg-neutral-100 p-0.5">
                  <button
                    type="button"
                    onClick={() => setSelectedConfidence("90")}
                    className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedConfidence === "90"
                        ? "bg-white font-bold text-primary shadow-2xs"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    90%
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedConfidence("95")}
                    className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedConfidence === "95"
                        ? "bg-white font-bold text-primary shadow-2xs"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    95%
                  </button>
                </div>
              </div>
            </div>

            {/* Chú thích biểu đồ */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="inline-block h-1 w-4 rounded-xs bg-primary" />
                  <span className="font-semibold text-neutral-800">
                    Mức số dư ước tính
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-4 rounded-xs bg-primary/20" />
                  <span className="text-neutral-600">
                    Khoảng dao động ({selectedConfidence}% tin cậy)
                  </span>
                </div>
              </div>
              <span className="rounded-sm bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
                Mô hình: {forecastData?.model_used || "Prophet"}
              </span>
            </div>

            {/* Biểu đồ Recharts */}
            <div className="h-[225px] w-full pt-1">
              {isClient && chartSeries.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={chartSeries}
                    margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="confidenceFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#285C4D"
                          stopOpacity={0.26}
                        />
                        <stop
                          offset="100%"
                          stopColor="#285C4D"
                          stopOpacity={0.06}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#E8ECE9"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="shortLabel"
                      stroke="#8E9B94"
                      fontSize={11}
                      tickLine={false}
                      axisLine={{ stroke: "#E0E5E2" }}
                      tickMargin={4}
                      interval={4}
                    />
                    <YAxis
                      stroke="#8E9B94"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={formatMillions}
                      domain={["auto", "auto"]}
                    />
                    <RechartsTooltip
                      content={
                        <ForecastTooltip modelLabel={forecastData?.model_used} />
                      }
                    />

                    {/* Vùng khoảng tin cậy */}
                    <Area
                      type="monotone"
                      dataKey="range"
                      stroke="none"
                      fill="url(#confidenceFill)"
                      isAnimationActive={true}
                    />
                    {/* Đường dự báo chính */}
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="#285C4D"
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{
                        r: 5,
                        fill: "#285C4D",
                        stroke: "#FFFFFF",
                        strokeWidth: 2,
                      }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-md bg-neutral-50 text-xs text-neutral-500">
                  Đang tải biểu đồ dòng tiền...
                </div>
              )}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 4. Nhận xét & Gợi ý cân đối (Không viền màu)             */}
          {/* ======================================================== */}
          <section
            className="fc-rise rounded-lg bg-[#F4F8F3] p-3.5 shadow-sm ring-1 ring-neutral-900/5"
            style={delay(350)}
          >
            <div className="flex items-start gap-2.5">
              <IconChip color={C.yellow} size={32}>
                <Lightbulb size={18} weight="fill" />
              </IconChip>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-primary">
                      Ghi chú &amp; Gợi ý cho tháng tới
                    </h3>
                    <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                      Tự động tổng hợp
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-600">
                    <ClockAfternoon size={13} />
                    Đã xem xét {forecastData?.transactions_analyzed ?? 0} giao
                    dịch
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-neutral-800 md:text-sm">
                  &ldquo;
                  {forecastData?.ai_commentary ||
                    "Hệ thống đang tổng hợp nhịp thu chi từ lịch sử giao dịch gần đây của bạn."}
                  &rdquo;
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <Link
                    href="/chat"
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-600"
                  >
                    <ChatCircleDots size={14} weight="bold" />
                    Hỏi thêm trợ lý
                  </Link>
                  <Link
                    href="/spending"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-900/10 transition-colors hover:bg-neutral-50"
                  >
                    Xem sổ chi tiêu
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 5. Dự kiến chi tiêu theo từng nhóm (Không viền màu)      */}
          {/* ======================================================== */}
          <section
            className="fc-rise space-y-2.5 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
            style={delay(410)}
          >
            <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <IconChip color={C.bronze}>
                  <Receipt size={18} weight="fill" />
                </IconChip>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                    Dự kiến chi tiêu theo từng khoản
                  </h3>
                  <p className="text-[11px] text-neutral-600">
                    Đối chiếu mức dự chi 30 ngày tới so với tháng trước
                  </p>
                </div>
              </div>

              <div className="flex w-fit items-center gap-1.5 rounded-md bg-neutral-50 px-2.5 py-1 text-xs text-neutral-700 ring-1 ring-neutral-900/5">
                <span>Tổng dự chi:</span>
                <strong className="text-neutral-900 tabular-nums">
                  {formatVND(totalForecastExpense)}
                </strong>
                <span
                  className={`font-bold tabular-nums ${
                    Number(expenseChangePercent) > 0
                      ? "text-danger"
                      : "text-primary"
                  }`}
                >
                  (
                  {Number(expenseChangePercent) > 0
                    ? `+${expenseChangePercent}%`
                    : `${expenseChangePercent}%`}
                  )
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {categoryForecast.map((item) => {
                const diff = item.forecastAmount - item.lastMonthAmount;
                const pct =
                  item.lastMonthAmount > 0
                    ? ((diff / item.lastMonthAmount) * 100).toFixed(1)
                    : "0.0";
                const isIncrease = diff > 0;
                const catMeta = CATEGORY_META_MAP[item.id] || {
                  icon: Receipt,
                  color: C.teal,
                };
                const Icon = catMeta.icon;
                const chipBg = item.color || catMeta.color;

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2.5 rounded-md bg-neutral-50/90 p-2.5 transition-all hover:bg-white hover:shadow-2xs hover:ring-1 hover:ring-neutral-900/5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <IconChip color={chipBg} size={32}>
                        <Icon size={16} weight="fill" />
                      </IconChip>
                      <div className="min-w-0">
                        <span className="block truncate text-xs font-bold text-neutral-900">
                          {item.name}
                        </span>
                        <span className="block truncate text-[11px] text-neutral-500">
                          Tháng trước: {formatMillions(item.lastMonthAmount)}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="text-xs font-extrabold text-neutral-900 tabular-nums">
                        {formatMillions(item.forecastAmount)}
                      </div>
                      <div className="mt-0.5">
                        {isIncrease ? (
                          <span className="inline-flex items-center gap-0.5 rounded-sm bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-danger tabular-nums">
                            <ArrowUpRight size={10} weight="bold" /> +{pct}%
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 rounded-sm bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-primary tabular-nums">
                            <ArrowDownRight size={10} weight="bold" /> {pct}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* ======================================================== */}
      {/* 6. Lưu ý tham khảo (Không viền màu)                      */}
      {/* ======================================================== */}
      <div className="flex items-start gap-2.5 rounded-lg bg-neutral-50 p-3 text-xs text-neutral-600 ring-1 ring-neutral-900/5">
        <IconChip color={C.slate} size={24}>
          <Info size={14} weight="fill" />
        </IconChip>
        <p className="leading-relaxed">
          <strong className="text-neutral-800">Lưu ý:</strong> Các con số dự báo
          được tính dựa trên lịch sử giao dịch của bạn để tiện lên kế hoạch chi
          tiêu, có thể thay đổi nếu phát sinh khoản thu hoặc chi đột xuất.
        </p>
      </div>
    </div>
  );
}