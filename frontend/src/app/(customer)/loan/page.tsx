"use client";

import React, {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  Calculator,
  Warning,
  HandCoins,
  CheckCircle,
  ArrowsClockwise,
  House,
  Car,
  ShoppingBag,
  Storefront,
  Wallet,
  CalendarBlank,
  ChartBar,
  ChatCircleDots,
  Scales,
  Info,
} from "@phosphor-icons/react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  apiClient,
  getToken,
  type LoanAdviceResponse,
} from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";

// Hook kiểm tra client-mount an toàn cho React 19 & Next.js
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
const LOAN_CSS = `
@keyframes ln-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes ln-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes ln-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes ln-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.ln-rise { opacity: 0; animation: ln-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.ln-ring { animation: ln-ring 2s ease-out infinite; }
.ln-glow { animation: ln-glow 7.5s ease-in-out infinite; }
.ln-btn { position: relative; overflow: hidden; }
.ln-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.ln-btn:hover::after { animation: ln-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .ln-rise { opacity: 1; animation: none; }
  .ln-ring, .ln-glow { animation: none; }
  .ln-btn:hover::after { animation: none; }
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
function useCountUp(target: number, duration = 900) {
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

interface LoanPurposeOption {
  id: string;
  label: string;
  shortDesc: string;
  rateLabel: string;
  color: string;
  icon: React.ReactNode;
}

const LOAN_PURPOSES: LoanPurposeOption[] = [
  {
    id: "home",
    label: "Mua nhà / Sửa nhà",
    shortDesc: "Mua căn hộ, đất ở hoặc cải tạo nhà",
    rateLabel: "8.5%/năm",
    color: C.primary,
    icon: <House size={16} weight="fill" />,
  },
  {
    id: "car",
    label: "Mua ô tô / Xe máy",
    shortDesc: "Mua xe đi lại hoặc đổi xe mới",
    rateLabel: "8.5%/năm",
    color: C.blue,
    icon: <Car size={16} weight="fill" />,
  },
  {
    id: "consumer",
    label: "Tiêu dùng cá nhân",
    shortDesc: "Chi tiêu gia đình, học tập, mua sắm",
    rateLabel: "8.5%/năm",
    color: C.teal,
    icon: <ShoppingBag size={16} weight="fill" />,
  },
  {
    id: "business",
    label: "Kinh doanh nhỏ",
    shortDesc: "Bổ sung vốn nhập hàng, mở rộng quán",
    rateLabel: "8.5%/năm",
    color: C.bronze,
    icon: <Storefront size={16} weight="fill" />,
  },
];

const TERM_OPTIONS = [12, 24, 36, 60];

const QUICK_AMOUNTS = [
  { label: "50 triệu", value: 50000000 },
  { label: "100 triệu", value: 100000000 },
  { label: "200 triệu", value: 200000000 },
  { label: "500 triệu", value: 500000000 },
  { label: "1 tỷ", value: 1000000000 },
];

export default function LoanAdvisoryPage() {
  const isMounted = useIsClient();

  // State nhập liệu
  const [purpose, setPurpose] = useState<string>("consumer");
  const [loanAmount, setLoanAmount] = useState<number>(200000000);
  const [termMonths, setTermMonths] = useState<number>(36);

  // State kết quả từ Backend API
  const [loanResult, setLoanResult] = useState<LoanAdviceResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
  };

  const selectedPurposeObj = useMemo(
    () => LOAN_PURPOSES.find((p) => p.id === purpose) || LOAN_PURPOSES[2],
    [purpose]
  );

  // Gọi API Backend POST /api/v1/tools/loan-advice
  const fetchLoanAdvice = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = getToken() || undefined;
      const result = await apiClient.getLoanAdvice(
        {
          purpose: selectedPurposeObj.label,
          amount: loanAmount,
          term_months: termMonths,
        },
        token,
        false
      );
      setLoanResult(result);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Chưa tính được bảng ước tính khoản vay từ máy chủ.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [selectedPurposeObj.label, loanAmount, termMonths]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLoanAdvice();
  };

  // Dữ liệu biểu đồ so sánh khoản trả hàng tháng theo các kỳ hạn
  const comparisonData = useMemo(() => {
    const annualRate = (loanResult?.interest_rate ?? 8.5) / 100;
    const monthlyRate = annualRate / 12;
    return TERM_OPTIONS.map((term) => {
      const factor = Math.pow(1 + monthlyRate, term);
      const monthlyPayment =
        (loanAmount * (monthlyRate * factor)) / (factor - 1);
      return {
        term,
        termLabel: `${term} tháng`,
        paymentInMillion: Number((monthlyPayment / 1000000).toFixed(2)),
        rawAmount: monthlyPayment,
      };
    });
  }, [loanAmount, loanResult?.interest_rate]);

  const displayIncome = loanResult?.monthly_income ?? 35000000;
  const displayDebt = loanResult?.current_debt ?? 2500000;

  const monthlyPayShown = useCountUp(
    loanResult ? loanResult.monthly_payment : 0
  );

  // Class thẻ chuẩn đồng bộ 100% với Dashboard (không viền màu)
  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label =
    "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  return (
    <div className="relative space-y-3">
      <style>{LOAN_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="ln-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.sage}22 0%, ${C.primary}12 55%, transparent 75%)`,
          }}
        />
        <div
          className="ln-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.blue}0D 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* ======================================================== */}
      {/* 1. Banner Tính thử Khoản vay (Chuẩn Banner Dashboard)    */}
      {/* ======================================================== */}
      <section
        className="ln-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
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
                <span className="ln-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Ước tính vay &amp; Trả góp
            </span>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Tính thử khoản vay phù hợp với thu nhập
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              Chọn mục đích, số tiền và thời gian muốn trả để xem ngay mỗi tháng
              cần đóng bao nhiêu và mức độ cân đối với thu nhập.
            </p>
          </div>

          {/* Thông tin thu nhập & nợ hiện tại */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-md bg-neutral-50 px-2.5 py-1.5 text-xs ring-1 ring-neutral-900/5">
              <IconChip color={C.sage} size={22}>
                <Wallet size={13} weight="fill" />
              </IconChip>
              <span className="text-neutral-600">Thu nhập:</span>
              <strong className="text-neutral-900 tabular-nums">
                {formatCurrency(displayIncome)}/tháng
              </strong>
            </div>
            <div className="inline-flex items-center gap-2 rounded-md bg-neutral-50 px-2.5 py-1.5 text-xs ring-1 ring-neutral-900/5">
              <IconChip color={C.bronze} size={22}>
                <Scales size={13} weight="fill" />
              </IconChip>
              <span className="text-neutral-600">Nợ đang trả:</span>
              <strong className="text-neutral-900 tabular-nums">
                {formatCurrency(displayDebt)}/tháng
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. Bảng thiết lập thông tin khoản vay (Không viền màu)   */}
      {/* ======================================================== */}
      <section
        className="ln-rise rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
        style={delay(80)}
      >
        <form onSubmit={handleCalculate} className="space-y-3">
          <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.primary}>
                <HandCoins size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                  Chọn nhu cầu và số tiền muốn vay
                </h3>
                <p className="text-[11px] text-neutral-600">
                  Lãi suất tham khảo hiện tại:{" "}
                  <strong className="text-primary">8.5%/năm</strong> (trả góp
                  đều hàng tháng)
                </p>
              </div>
            </div>

            <Link
              href="/chat"
              className="inline-flex items-center gap-1.5 self-start rounded-md bg-white px-2.5 py-1.5 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary sm:self-auto"
            >
              <ChatCircleDots
                size={14}
                weight="fill"
                style={{ color: C.teal }}
              />
              <span>Nhờ trợ lý tư vấn</span>
            </Link>
          </div>

          {/* 4 thẻ chọn mục đích vay */}
          <div className="space-y-1.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
              1. Mục đích khoản vay
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {LOAN_PURPOSES.map((item) => {
                const isSelected = purpose === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPurpose(item.id)}
                    className={`flex items-start gap-2.5 rounded-md p-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-secondary/80 shadow-2xs ring-1 ring-neutral-900/10"
                        : "bg-neutral-50/80 hover:bg-neutral-100/80"
                    }`}
                  >
                    <IconChip color={item.color} size={30}>
                      {item.icon}
                    </IconChip>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-neutral-900">
                        {item.label}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-neutral-500">
                        {item.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Số tiền muốn vay + Kỳ hạn trả góp */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {/* Cột trái (2/3): Thanh kéo số tiền */}
            <div className="space-y-2 rounded-md bg-neutral-50 p-3 lg:col-span-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="loan-amount-range"
                  className="text-[11px] font-bold uppercase tracking-wider text-neutral-700"
                >
                  2. Số tiền muốn vay
                </label>
                <span className="text-lg font-extrabold tracking-tight text-primary tabular-nums md:text-xl">
                  {formatCurrency(loanAmount)}
                </span>
              </div>

              <input
                id="loan-amount-range"
                type="range"
                min={20000000}
                max={1000000000}
                step={10000000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-neutral-200 accent-[#285C4D]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-0.5 hidden text-[11px] font-semibold text-neutral-500 sm:inline">
                    Chọn nhanh:
                  </span>
                  {QUICK_AMOUNTS.map((q) => (
                    <button
                      key={q.value}
                      type="button"
                      onClick={() => setLoanAmount(q.value)}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        loanAmount === q.value
                          ? "bg-primary font-bold text-white shadow-2xs"
                          : "bg-white text-neutral-700 ring-1 ring-neutral-900/5 hover:bg-secondary hover:text-primary"
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-neutral-500">
                  20 triệu – 1 tỷ ₫
                </span>
              </div>
            </div>

            {/* Cột phải (1/3): Kỳ hạn vay */}
            <div className="flex flex-col justify-between space-y-2 rounded-md bg-neutral-50 p-3">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                  3. Thời gian trả góp
                </span>
                <p className="mt-0.5 text-[11px] text-neutral-500">
                  Kỳ hạn càng dài số tiền đóng mỗi tháng càng nhẹ
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {TERM_OPTIONS.map((term) => {
                  const active = termMonths === term;
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setTermMonths(term)}
                      className={`flex min-h-[34px] items-center justify-center gap-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-primary text-white shadow-2xs"
                          : "bg-white text-neutral-700 ring-1 ring-neutral-900/5 hover:bg-secondary/70"
                      }`}
                    >
                      <CalendarBlank
                        size={13}
                        weight="fill"
                        style={{ color: active ? C.yellow : C.teal }}
                      />
                      <span>
                        {term} tháng ({term / 12}n)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Nút tính toán */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-neutral-100 pt-2.5 sm:flex-row">
            <span className="text-xs text-neutral-600">
              Đối chiếu với thu nhập{" "}
              <strong className="text-neutral-800">
                {formatCurrency(displayIncome)}/tháng
              </strong>{" "}
              để kiểm tra mức độ an toàn.
            </span>
            <button
              type="submit"
              disabled={loading}
              className="ln-btn inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-primary-600 disabled:opacity-60 sm:w-auto md:text-sm cursor-pointer"
            >
              <Calculator size={16} weight="bold" />
              <span>
                {loading ? "Đang tính bảng trả góp..." : "Tính thử khoản vay"}
              </span>
            </button>
          </div>
        </form>
      </section>

      {/* HIỂN THỊ LỖI NẾU GỌI API THẤT BẠI */}
      {error && (
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-red-50/90 p-3.5 text-red-800 ring-1 ring-red-200/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-xs">
            <IconChip color={C.coral} size={28}>
              <Warning size={15} weight="fill" />
            </IconChip>
            <div>
              <p className="font-bold">Chưa tính được kết quả khoản vay</p>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchLoanAdvice}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <ArrowsClockwise size={14} weight="bold" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {/* TRẠNG THÁI LOADING SKELETON */}
      {loading && (
        <div className="space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-48 rounded-md" />
            <Skeleton className="h-5 w-36 rounded-md" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
          </div>
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. Kết quả ước tính từ Backend                           */}
      {/* ======================================================== */}
      {!loading && loanResult && (
        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* 3 Thẻ chỉ số kết quả */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Thẻ 1: Tiền trả mỗi tháng */}
            <div className={`ln-rise ${card}`} style={delay(40)}>
              <div className="flex items-center gap-2">
                <IconChip color={C.primary}>
                  <Calculator size={18} weight="fill" />
                </IconChip>
                <p className={label}>Trả góp mỗi tháng</p>
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-xl font-bold tracking-tight text-primary tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(
                    Math.round(monthlyPayShown)
                  )}
                </span>
                <span className="text-xs font-semibold text-neutral-700">
                  ₫/tháng
                </span>
              </div>
              <p className="mt-2 text-[11px] text-neutral-600">
                Bao gồm cả gốc và lãi ({loanResult.interest_rate}%/năm)
              </p>
            </div>

            {/* Thẻ 2: Tổng tiền trả nợ hàng tháng */}
            <div className={`ln-rise ${card}`} style={delay(110)}>
              <div className="flex items-center gap-2">
                <IconChip color={C.blue}>
                  <Scales size={18} weight="fill" />
                </IconChip>
                <p className={label}>Tổng nợ trả hàng tháng</p>
              </div>
              <div className="mt-2">
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {formatCurrency(loanResult.total_monthly_debt)}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-neutral-600">
                Cộng dồn với nợ cũ{" "}
                <strong className="text-neutral-800">
                  {formatCurrency(loanResult.current_debt)}
                </strong>
              </p>
            </div>

            {/* Thẻ 3: Mức vay gợi ý */}
            <div className={`ln-rise ${card}`} style={delay(180)}>
              <div className="flex items-center gap-2">
                <IconChip color={C.yellow}>
                  <HandCoins size={18} weight="fill" />
                </IconChip>
                <p className={label}>
                  {loanResult.eligible
                    ? "Hạn mức vay phù hợp"
                    : "Mức vay tối đa nên chọn"}
                </p>
              </div>
              <div className="mt-2">
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {formatCurrency(
                    loanResult.max_amount ??
                      loanResult.recommended_amount ??
                      loanResult.requested_amount
                  )}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-neutral-600">
                Giữ tổng tiền trả nợ không quá 50% thu nhập
              </p>
            </div>
          </div>

          {/* Khung đánh giá chi tiết & Thước đo tỷ lệ nợ/thu nhập */}
          <section className="space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
            <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <IconChip color={loanResult.eligible ? C.sage : C.coral}>
                  {loanResult.eligible ? (
                    <CheckCircle size={18} weight="fill" />
                  ) : (
                    <Warning size={18} weight="fill" />
                  )}
                </IconChip>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                    Đánh giá khả năng chi trả ({loanResult.purpose})
                  </h3>
                  <p className="text-[11px] text-neutral-600">
                    Khoản vay {formatCurrency(loanResult.requested_amount)} trong{" "}
                    {loanResult.term_months} tháng
                  </p>
                </div>
              </div>

              {loanResult.eligible ? (
                <span className="inline-flex items-center gap-1.5 self-start rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 sm:self-auto">
                  <CheckCircle size={14} weight="fill" />
                  Vừa sức chi trả
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 self-start rounded-md bg-red-50 px-2.5 py-1 text-xs font-bold text-[#A43F35] sm:self-auto">
                  <Warning size={14} weight="fill" />
                  Áp lực trả nợ cao
                </span>
              )}
            </div>

            {/* Thanh đo tỷ lệ nợ trên thu nhập (DTI) */}
            <div className="space-y-2 rounded-md bg-neutral-50 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs">
                  <span className="font-bold text-neutral-800">
                    Tỷ lệ tiền trả nợ trên thu nhập hàng tháng:{" "}
                  </span>
                  <span
                    className={`text-sm font-extrabold tabular-nums ${
                      loanResult.eligible ? "text-primary" : "text-[#A43F35]"
                    }`}
                  >
                    {loanResult.dti.toFixed(1)}%
                  </span>
                </div>
                <span className="text-xs font-medium text-neutral-600">
                  Mức an toàn khuyến nghị: <strong>dưới 50%</strong>
                </span>
              </div>

              <div className="space-y-1">
                <div className="relative flex h-2 w-full overflow-hidden rounded-sm bg-neutral-200">
                  <div className="h-full w-1/2 border-r border-dashed border-neutral-500 bg-emerald-100/70" />
                  <div className="h-full w-1/2 bg-red-100/40" />
                  <div
                    className="absolute top-0 bottom-0 left-0 rounded-sm transition-all duration-700"
                    style={{
                      width: `${Math.min(100, Math.max(5, loanResult.dti))}%`,
                      backgroundColor: loanResult.eligible
                        ? C.primary
                        : "#A43F35",
                    }}
                  />
                </div>

                <div className="flex justify-between text-[11px] font-semibold text-neutral-500">
                  <span>0%</span>
                  <span className="text-emerald-700">35% (Nhẹ nhàng)</span>
                  <span className="text-amber-700">50% (Giới hạn)</span>
                  <span className="text-red-600">100%</span>
                </div>
              </div>
            </div>

            {/* Nhận xét & Gợi ý điều chỉnh */}
            {!loanResult.eligible ? (
              <div className="space-y-1.5 rounded-md bg-[#FFF5F4] p-3 text-[#A43F35]">
                <div className="flex items-start gap-2">
                  <Warning
                    size={16}
                    weight="fill"
                    className="mt-0.5 shrink-0"
                  />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold leading-snug">
                      {loanResult.message}
                    </h4>
                    {loanResult.reasons && loanResult.reasons.length > 0 && (
                      <ul className="list-disc space-y-0.5 pl-4 text-xs text-neutral-800">
                        {loanResult.reasons.map((r, i) => (
                          <li key={`reason-${i}`}>{r}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                {loanResult.suggestions && loanResult.suggestions.length > 0 && (
                  <div className="space-y-1 pl-6">
                    <p className="text-xs font-bold text-neutral-900">
                      Bạn có thể cân nhắc điều chỉnh:
                    </p>
                    <ul className="list-disc space-y-0.5 pl-4 text-xs text-neutral-800">
                      {loanResult.suggestions.map((s, i) => (
                        <li key={`sug-${i}`}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-1.5 rounded-md bg-emerald-50 p-3 text-emerald-900">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <CheckCircle
                    size={16}
                    weight="fill"
                    className="shrink-0 text-emerald-600"
                  />
                  <span>{loanResult.message}</span>
                </div>
                {loanResult.suggestions && loanResult.suggestions.length > 0 && (
                  <ul className="list-disc space-y-0.5 pl-6 text-xs text-emerald-800">
                    {loanResult.suggestions.map((s, i) => (
                      <li key={`ok-sug-${i}`}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>

          {/* 4. Biểu đồ so sánh khoản trả theo các kỳ hạn */}
          <section className="space-y-2.5 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
            <div className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <IconChip color={C.teal}>
                  <ChartBar size={18} weight="fill" />
                </IconChip>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                    So sánh tiền trả mỗi tháng theo kỳ hạn
                  </h3>
                  <p className="text-[11px] text-neutral-600">
                    Cùng mức vay {formatCurrency(loanAmount)} (lãi{" "}
                    {loanResult.interest_rate}%/năm), chọn kỳ hạn khác nhau sẽ
                    đóng bao nhiêu?
                  </p>
                </div>
              </div>
              <span className="self-start rounded-md bg-secondary px-2 py-0.5 text-[11px] font-bold text-primary sm:self-auto">
                Đang chọn: {termMonths} tháng
              </span>
            </div>

            <div className="h-[190px] w-full pt-1">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonData}
                    margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#EDF1EE"
                    />
                    <XAxis
                      dataKey="termLabel"
                      tick={{ fill: "#5E6662", fontSize: 11 }}
                      tickLine={false}
                      axisLine={{ stroke: "#E1E7E2" }}
                    />
                    <YAxis
                      tick={{ fill: "#5E6662", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `${val} tr`}
                    />
                    <RechartsTooltip
                      formatter={(val: unknown) => [
                        formatCurrency(Number(val || 0) * 1000000),
                        "Tiền đóng mỗi tháng",
                      ]}
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        border: "1px solid #E1E7E2",
                        boxShadow: "0 4px 12px rgba(22, 32, 28, 0.08)",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    />
                    <Bar
                      dataKey="paymentInMillion"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={52}
                    >
                      {comparisonData.map((entry) => (
                        <Cell
                          key={`term-bar-${entry.term}`}
                          fill={entry.term === termMonths ? C.primary : C.blue}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full animate-pulse items-center justify-center rounded-md bg-neutral-100/70 text-xs text-neutral-500">
                  Đang tải biểu đồ so sánh...
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. Lưu ý miễn trừ trách nhiệm (Không viền màu)           */}
      {/* ======================================================== */}
      <div
        className="flex items-start gap-2.5 rounded-lg p-3.5 shadow-2xs ring-1 ring-neutral-900/5"
        style={{
          backgroundColor: "#F6EAC8",
          color: "#714D11",
        }}
      >
        <IconChip color={C.bronze} size={24}>
          <Info size={14} weight="fill" />
        </IconChip>
        <div className="space-y-0.5">
          <h4 className="text-xs font-bold text-[#714D11]">
            Lưu ý về số liệu ước tính
          </h4>
          <p className="text-xs leading-relaxed text-[#714D11]">
            {loanResult?.disclaimer ||
              "Bảng tính trên chỉ để bạn tham khảo kế hoạch tài chính. Hạn mức và lãi suất thực tế sẽ được ngân hàng xác nhận sau khi xem xét hồ sơ cụ thể."}
          </p>
        </div>
      </div>
    </div>
  );
}