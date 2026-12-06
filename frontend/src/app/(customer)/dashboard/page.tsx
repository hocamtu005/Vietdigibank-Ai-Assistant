"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  Sparkle,
  TrendUp,
  Warning,
  ShieldCheck,
  ArrowRight,
  ChartPieSlice,
  ChartLineUp,
  CaretRight,
  CaretLeft,
  CaretDown,
  Info,
  Wallet,
  Receipt,
  Target,
  ArrowUp,
  ArrowDown,
  CalendarCheck,
  Gift,
  PiggyBank,
  Coins,
  Megaphone,
  ArrowsLeftRight,
  ShoppingBag,
  ForkKnife,
  Car,
  House,
  FilmSlate,
  Heartbeat,
  GraduationCap,
  Tag,
  LockKey,
  Wrench,
  ChatCircleDots,
} from "@phosphor-icons/react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import {
  getSpendingSummaryByCategory,
  CategoryNames,
} from "@/mock/spending";
import { getAccountsByUserId } from "@/mock/accounts";
import { getTransactionsByUserId } from "@/mock/transactions";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api-client";

// Hook chuẩn đoán client-mount tương thích React 19 và ESLint
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

// Bảng màu chuẩn theo Design System (06_COLOR_SYSTEM.md)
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

type IconType = React.ComponentType<{
  size?: number;
  weight?: "regular" | "bold" | "fill";
  className?: string;
}>;

/* ----------------------------------------------------------------------------
   DỮ LIỆU MINH HOẠ
   (các khối dưới đây là dữ liệu mẫu, khi có API thật thì thay vào đây)
   -------------------------------------------------------------------------- */

// Dự báo dòng tiền 5 tuần tới
type ForecastPoint = {
  week: string;
  balance: number;
  raw: number;
  note: string;
};
const FORECAST_DATA: ForecastPoint[] = [
  { week: "Hiện tại", balance: 150.5, raw: 150500000, note: "Số dư hiện có" },
  { week: "Tuần 1", balance: 143.2, raw: 143200000, note: "Chi định kỳ sinh hoạt" },
  { week: "Tuần 2", balance: 137.8, raw: 137800000, note: "Thanh toán hóa đơn" },
  { week: "Tuần 3", balance: 132.5, raw: 132500000, note: "Chi tiêu mua sắm" },
  { week: "Tuần 4 (Lương)", balance: 174.5, raw: 174500000, note: "Dự kiến nhận lương" },
  { week: "Cuối tháng", balance: 169.0, raw: 169000000, note: "Sau trích tích lũy" },
];
const PAYDAY_INDEX = 4;

// Mục tiêu tích lũy: tất cả số liệu bên dưới suy ra từ 2 con số này
const SAVINGS_TARGET = 65_000_000;
const SAVINGS_PERCENT = 76;
const SAVINGS_SAVED = Math.round((SAVINGS_TARGET * SAVINGS_PERCENT) / 100); // 49.400.000

// Lãi tiền gửi: tính từ số dư tiết kiệm từng tháng và lãi suất, không gõ cứng
const INTEREST_RATE = 5.2; // %/năm
const PRINCIPAL_TREND = [
  { m: "T7", p: 41_000_000 },
  { m: "T8", p: 43_200_000 },
  { m: "T9", p: 45_100_000 },
  { m: "T10", p: 46_800_000 },
  { m: "T11", p: 48_200_000 },
  { m: "T12", p: SAVINGS_SAVED },
];
const INTEREST_TREND = PRINCIPAL_TREND.map((x) => ({
  m: x.m,
  v: Math.round((x.p * INTEREST_RATE) / 100 / 12),
}));
const CASHBACK_THIS_MONTH = 186_000;
const RATES_TODAY = [
  { term: "6 tháng", rate: "4,8%" },
  { term: "12 tháng", rate: "5,2%" },
  { term: "24 tháng", rate: "5,6%" },
];

// Ưu đãi chung của ngân hàng (không phải gợi ý riêng cho từng khách)
type Promo = {
  id: string;
  tag: string;
  color: string;
  icon: IconType;
  title: string;
  desc: string;
  until: string; // dd/mm/yyyy
  terms: string;
};
const PROMOS: Promo[] = [
  {
    id: "cashback-bills",
    tag: "Hoàn tiền",
    color: C.coral,
    icon: Receipt,
    title: "Hoàn 5% khi trả hóa đơn điện, nước, internet",
    desc: "Thanh toán trong ứng dụng, hoàn tối đa 100.000 ₫ mỗi tháng.",
    until: "31/12/2026",
    terms:
      "Áp dụng cho hóa đơn trả bằng tài khoản thanh toán. Tiền hoàn về tài khoản trong 3 ngày làm việc. Mỗi khách hàng nhận tối đa 100.000 ₫ mỗi tháng.",
  },
  {
    id: "savings-bonus",
    tag: "Tiết kiệm",
    color: C.yellow,
    icon: PiggyBank,
    title: "Cộng thêm 0,3%/năm cho sổ tiết kiệm 12 tháng",
    desc: "Mở sổ online từ 10.000.000 ₫ trước ngày 20/12/2026.",
    until: "20/12/2026",
    terms:
      "Chỉ áp dụng cho sổ mở mới qua ứng dụng, kỳ hạn 12 tháng. Lãi cộng thêm tính trên toàn bộ kỳ hạn. Rút trước hạn sẽ hưởng lãi không kỳ hạn.",
  },
  {
    id: "free-transfer",
    tag: "Miễn phí",
    color: C.teal,
    icon: ArrowsLeftRight,
    title: "Miễn phí chuyển khoản liên ngân hàng",
    desc: "Không thu phí với giao dịch dưới 50.000.000 ₫.",
    until: "31/01/2027",
    terms:
      "Áp dụng cho chuyển khoản nhanh qua ứng dụng. Giao dịch từ 50.000.000 ₫ trở lên vẫn tính phí theo biểu phí hiện hành.",
  },
  {
    id: "shop-online",
    tag: "Mua sắm",
    color: C.blue,
    icon: ShoppingBag,
    title: "Hoàn 3% khi mua sắm online bằng thẻ",
    desc: "Áp dụng cho các sàn thương mại điện tử, hoàn tối đa 150.000 ₫ mỗi tháng.",
    until: "31/12/2026",
    terms:
      "Áp dụng cho giao dịch thẻ trực tuyến thành công. Không áp dụng cho giao dịch đã hoàn hoặc hủy. Tiền hoàn tính vào cuối tháng.",
  },
];

// Tin mới từ ngân hàng
type NewsTag = "Bảo mật" | "Cập nhật" | "Bảo trì" | "Sản phẩm";
type NewsItem = {
  id: string;
  tag: NewsTag;
  date: string;
  title: string;
  body: string;
  isNew?: boolean;
};
const NEWS_TAG: Record<NewsTag, { color: string; icon: IconType }> = {
  "Bảo mật": { color: C.coral, icon: LockKey },
  "Cập nhật": { color: C.primary, icon: Sparkle },
  "Bảo trì": { color: C.bronze, icon: Wrench },
  "Sản phẩm": { color: C.teal, icon: ChartLineUp },
};
const NEWS: NewsItem[] = [
  {
    id: "otp",
    tag: "Bảo mật",
    date: "03/12/2026",
    title: "Không chia sẻ mã OTP cho bất kỳ ai",
    body: "Ngân hàng không bao giờ gọi điện hay nhắn tin xin mã OTP. Nếu nhận được yêu cầu như vậy, hãy dừng lại và gọi hotline 1900 8888.",
    isNew: true,
  },
  {
    id: "ai-shortcut",
    tag: "Cập nhật",
    date: "01/12/2026",
    title: "Trợ lý AI hiểu thêm cách gõ tắt",
    body: "Bạn có thể hỏi “giao dịch 500k” hoặc gõ không dấu, trợ lý vẫn hiểu đúng số tiền và thời gian.",
    isNew: true,
  },
  {
    id: "maintenance",
    tag: "Bảo trì",
    date: "28/11/2026",
    title: "Bảo trì hệ thống ngày 13/12/2026",
    body: "Từ 01:00 đến 03:00, ứng dụng có thể gián đoạn. Bạn nên hoàn tất các giao dịch cần thiết trước giờ này.",
  },
  {
    id: "forecast",
    tag: "Sản phẩm",
    date: "20/11/2026",
    title: "Có thêm màn hình dự đoán dòng tiền",
    body: "Xem số dư dự kiến theo từng tuần và nhận lưu ý khi số dư có thể xuống thấp.",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("vi-VN").format(amount) + " ₫";
const formatTr = (raw: number) =>
  (raw / 1000000).toFixed(1).replace(".", ",") + " tr";

// Số ngày còn lại tới một ngày dạng dd/mm/yyyy
const daysUntil = (ddmmyyyy: string, now: Date) => {
  const [d, m, y] = ddmmyyyy.split("/").map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59);
  return Math.ceil((end.getTime() - now.getTime()) / 86400000);
};

/* ----------------------------------------------------------------------------
   CSS chuyển động (không cần cài thêm thư viện)
   -------------------------------------------------------------------------- */
const DASH_CSS = `
@keyframes db-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes db-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes db-progress { from { width: 0; } to { width: 100%; } }
@keyframes db-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes db-in { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: none; } }
.db-rise { opacity: 0; animation: db-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.db-in { opacity: 0; animation: db-in .45s ease-out forwards; animation-delay: var(--d, 0ms); }
.db-ring { animation: db-ring 2s ease-out infinite; }
.db-btn { position: relative; overflow: hidden; }
.db-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.db-btn:hover::after { animation: db-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .db-rise, .db-in { opacity: 1; animation: none; }
  .db-ring { animation: none; }
  .db-btn:hover::after { animation: none; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;

const delay = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

/* ----------------------------------------------------------------------------
   Hook
   -------------------------------------------------------------------------- */
function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

// Đếm số từ giá trị cũ lên giá trị mới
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

// Bật sau lần render đầu tiên để thanh tiến độ chạy từ 0 lên
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}

/* ----------------------------------------------------------------------------
   Thành phần nhỏ
   -------------------------------------------------------------------------- */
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
      style={{ width: size, height: size, backgroundColor: color, color: iconColorOn(color) }}
    >
      {children}
    </span>
  );
}

// Chọn icon theo tên danh mục (khớp theo từ khoá, không khớp thì dùng icon Tag)
function CategoryIcon({ category, size = 14 }: { category: string; size?: number }) {
  const k = category.toLowerCase();
  const props = { size, weight: "fill" as const };
  if (/invest|dau[_-]?tu/.test(k)) return <Coins {...props} />;
  if (/food|eat|dining|an[_-]?uong|restaurant|cafe/.test(k)) return <ForkKnife {...props} />;
  if (/shop|mua/.test(k)) return <ShoppingBag {...props} />;
  if (/transport|travel|move|di[_-]?chuyen|taxi|fuel/.test(k)) return <Car {...props} />;
  if (/bill|util|hoa[_-]?don|electric|water/.test(k)) return <Receipt {...props} />;
  if (/house|rent|home|nha/.test(k)) return <House {...props} />;
  if (/entertain|fun|giai[_-]?tri|movie/.test(k)) return <FilmSlate {...props} />;
  if (/health|medic|suc[_-]?khoe/.test(k)) return <Heartbeat {...props} />;
  if (/edu|school|hoc/.test(k)) return <GraduationCap {...props} />;
  if (/insur|bao[_-]?hiem/.test(k)) return <ShieldCheck {...props} />;
  if (/transfer|chuyen/.test(k)) return <ArrowsLeftRight {...props} />;
  if (/gift|donat|qua/.test(k)) return <Gift {...props} />;
  return <Tag {...props} />;
}

function Ring({
  percent,
  color,
  ready,
  size = 56,
  stroke = 6,
  children,
}: {
  percent: number;
  color: string;
  ready: boolean;
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="stroke-neutral-200" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={ready ? c * (1 - percent / 100) : c}
          style={{ transition: "stroke-dashoffset 1.3s cubic-bezier(.22,.61,.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

function ForecastTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: ForecastPoint }[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-md bg-white px-3 py-2 text-xs shadow-md ring-1 ring-neutral-900/10">
      <p className="font-bold text-neutral-900">{p.week}</p>
      <p className="mt-0.5 font-semibold" style={{ color: C.primary }}>{formatCurrency(p.raw)}</p>
      <p className="mt-0.5 text-neutral-600">{p.note}</p>
    </div>
  );
}

type DotProps = { cx?: number; cy?: number; index?: number };
function renderForecastDot({ cx, cy, index }: DotProps) {
  const isPayday = index === PAYDAY_INDEX;
  return (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={isPayday ? 6 : 3.5}
      fill={isPayday ? C.yellow : "#FFFFFF"}
      stroke={isPayday ? "#FFFFFF" : C.primary}
      strokeWidth={2}
    />
  );
}

/* ----------------------------------------------------------------------------
   Ưu đãi (tự chuyển, có nút điều hướng và xem điều kiện)
   -------------------------------------------------------------------------- */
function PromoCarousel({ now }: { now: Date | null }) {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openTerms, setOpenTerms] = useState<string | null>(null);
  const stopped = paused || reduce || openTerms !== null;

  useEffect(() => {
    if (stopped) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % PROMOS.length), 5500);
    return () => clearTimeout(id);
  }, [index, stopped]);

  const go = (i: number) => {
    setIndex((i + PROMOS.length) % PROMOS.length);
    setOpenTerms(null);
  };

  return (
    <section
      className="flex h-full flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
      aria-roledescription="carousel"
      aria-label="Ưu đãi dành cho bạn"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <IconChip color={C.coral}>
            <Gift size={18} weight="fill" />
          </IconChip>
          <div>
            <h3 className="text-sm font-bold text-neutral-900">Ưu đãi hiện có</h3>
            <p className="text-[11px] text-neutral-600">
              {index + 1}/{PROMOS.length}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => go(index - 1)}
            aria-label="Ưu đãi trước"
            className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-700 transition-colors hover:bg-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <CaretLeft size={14} weight="bold" />
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Ưu đãi sau"
            className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-700 transition-colors hover:bg-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <CaretRight size={14} weight="bold" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex-1 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {PROMOS.map((p, i) => {
            const Icon = p.icon;
            const left = now ? daysUntil(p.until, now) : null;
            const open = openTerms === p.id;
            return (
              <div
                key={p.id}
                className="h-full w-full shrink-0 pr-0.5"
                aria-hidden={i !== index}
                role="group"
                aria-roledescription="slide"
              >
                <div
                  className="flex h-full flex-col rounded-md p-3.5"
                  style={{ backgroundColor: `${p.color}1F` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-bold"
                      style={{ backgroundColor: p.color, color: iconColorOn(p.color) }}
                    >
                      <Icon size={13} weight="fill" />
                      {p.tag}
                    </span>
                    {left !== null && left >= 0 && (
                      <span className="text-[11px] font-semibold text-neutral-700">
                        {left === 0 ? "Hết hạn hôm nay" : `Còn ${left} ngày`}
                      </span>
                    )}
                  </div>

                  <h4 className="mt-3 text-sm font-bold leading-snug text-neutral-900">{p.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-700">{p.desc}</p>

                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-600">
                    <CalendarCheck size={13} weight="fill" style={{ color: p.color === C.yellow ? C.bronze : p.color }} />
                    Đến hết {p.until}
                  </p>

                  <div className={`grid transition-all duration-300 ease-out ${open ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="rounded-md bg-white/80 p-2.5 text-[11px] leading-relaxed text-neutral-700">{p.terms}</p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-3">
                    <button
                      onClick={() => setOpenTerms(open ? null : p.id)}
                      aria-expanded={open}
                      tabIndex={i === index ? 0 : -1}
                      className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-[11px] font-semibold text-primary transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Điều kiện
                      <CaretDown size={12} weight="bold" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    <Link
                      href="/chat"
                      tabIndex={i === index ? 0 : -1}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-primary transition-colors hover:bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChatCircleDots size={13} weight="fill" />
                      Hỏi trợ lý
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {PROMOS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => go(i)}
              aria-label={`Xem ưu đãi ${i + 1}`}
              className="relative h-1.5 w-7 overflow-hidden rounded-sm bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {i === index && (
                <span
                  key={`${index}-${stopped}`}
                  className="absolute inset-y-0 left-0 bg-primary"
                  style={{
                    width: stopped ? "100%" : undefined,
                    animation: stopped ? "none" : "db-progress 5.5s linear forwards",
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-neutral-500">Ưu đãi chung của ngân hàng</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   Lãi và hoàn tiền
   -------------------------------------------------------------------------- */
function ProfitCard({ ready }: { ready: boolean }) {
  const [hoverBar, setHoverBar] = useState<number | null>(null);
  const last = INTEREST_TREND[INTEREST_TREND.length - 1];
  const prev = INTEREST_TREND[INTEREST_TREND.length - 2];
  const diff = last.v - prev.v;
  const max = Math.max(...INTEREST_TREND.map((x) => x.v));
  const yearAhead = Math.round((SAVINGS_SAVED * INTEREST_RATE) / 100);
  const shown = useCountUp(last.v);

  return (
    <section className="flex h-full flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
      <div className="flex items-center gap-2.5">
        <IconChip color={C.yellow}>
          <Coins size={18} weight="fill" />
        </IconChip>
        <div>
          <h3 className="text-sm font-bold text-neutral-900">Lãi và hoàn tiền</h3>
          <p className="text-[11px] text-neutral-600">Từ tiền gửi tiết kiệm của bạn</p>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] text-neutral-600">Lãi tháng này</p>
          <p className="text-xl font-bold tracking-tight text-primary tabular-nums">
            +{new Intl.NumberFormat("vi-VN").format(Math.round(shown))} ₫
          </p>
          <p className={`mt-0.5 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${diff >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            {diff >= 0 ? <ArrowUp size={11} weight="bold" /> : <ArrowDown size={11} weight="bold" />}
            {formatCurrency(Math.abs(diff))} so với tháng trước
          </p>
        </div>
      </div>

      {/* Cột lãi 6 tháng */}
      <div className="mt-3 flex h-24 items-end gap-2" role="img" aria-label="Lãi tiền gửi 6 tháng gần nhất">
        {INTEREST_TREND.map((b, i) => {
          const isLast = i === INTEREST_TREND.length - 1;
          const h = Math.max(18, (b.v / max) * 100);
          return (
            <div
              key={b.m}
              className="relative flex h-full flex-1 flex-col items-center justify-end gap-1"
              onMouseEnter={() => setHoverBar(i)}
              onMouseLeave={() => setHoverBar(null)}
            >
              {hoverBar === i && (
                <span className="db-in absolute -top-1 z-10 whitespace-nowrap rounded-md bg-neutral-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {formatCurrency(b.v)}
                </span>
              )}
              <div
                className="w-full rounded-sm transition-all ease-out"
                style={{
                  height: ready ? `${h * 0.72}%` : "0%",
                  backgroundColor: isLast ? C.primary : C.sage,
                  opacity: hoverBar === null || hoverBar === i ? 1 : 0.5,
                  transitionDuration: "900ms",
                  transitionDelay: `${i * 80}ms`,
                }}
              />
              <span className={`text-[10px] ${isLast ? "font-bold text-neutral-900" : "text-neutral-500"}`}>{b.m}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "Lãi suất đang hưởng", value: `${INTEREST_RATE.toString().replace(".", ",")}%/năm` },
          { label: "Hoàn tiền tháng này", value: formatCurrency(CASHBACK_THIS_MONTH) },
          { label: "Lãi dự kiến 12 tháng", value: formatCurrency(yearAhead) },
        ].map((s) => (
          <div key={s.label} className="rounded-md bg-neutral-50 px-1.5 py-2">
            <p className="text-[10px] leading-tight text-neutral-500">{s.label}</p>
            <p className="mt-1 text-[11px] font-bold leading-tight text-neutral-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-3">
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Lãi suất tiền gửi online hôm nay</p>
        <div className="flex flex-wrap gap-1.5">
          {RATES_TODAY.map((r) => (
            <span key={r.term} className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 text-[11px] text-neutral-700">
              {r.term}
              <strong className="text-primary">{r.rate}</strong>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-neutral-500">Số liệu minh hoạ, chỉ để tham khảo.</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   Tin mới từ ngân hàng
   -------------------------------------------------------------------------- */
function NewsCard() {
  const [openId, setOpenId] = useState<string | null>(NEWS[0].id);
  return (
    <section className="flex h-full flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <IconChip color={C.blue}>
            <Megaphone size={18} weight="fill" />
          </IconChip>
          <div>
            <h3 className="text-sm font-bold text-neutral-900">Tin từ ngân hàng</h3>
            <p className="text-[11px] text-neutral-600">Thông báo mới nhất dành cho khách hàng</p>
          </div>
        </div>
      </div>

      <ul className="mt-3 flex-1 space-y-1">
        {NEWS.map((n, i) => {
          const meta = NEWS_TAG[n.tag];
          const Icon = meta.icon;
          const open = openId === n.id;
          return (
            <li key={n.id} className="db-in" style={delay(200 + i * 90)}>
              <button
                onClick={() => setOpenId(open ? null : n.id)}
                aria-expanded={open}
                className={`flex w-full items-start gap-2.5 rounded-md p-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${open ? "bg-neutral-50" : "hover:bg-neutral-50"}`}
              >
                <IconChip color={meta.color} size={28}>
                  <Icon size={15} weight="fill" />
                </IconChip>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-1.5 text-[10px] text-neutral-500">
                    <span className="font-bold" style={{ color: meta.color }}>{n.tag}</span>
                    <span>{n.date}</span>
                    {n.isNew && (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-primary px-1.5 py-px text-[9px] font-bold uppercase text-white">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="db-ring absolute inset-0 rounded-full bg-white/70" />
                          <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
                        </span>
                        Mới
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-neutral-900">{n.title}</span>
                  <span className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-1.5 text-[11px] leading-relaxed text-neutral-600">{n.body}</span>
                    </span>
                  </span>
                </span>
                <CaretDown size={14} weight="bold" className={`mt-1 shrink-0 text-neutral-400 transition-transform duration-300 ${open ? "rotate-180 text-primary" : ""}`} />
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-500">
        <Info size={13} weight="fill" style={{ color: C.blue }} />
        Cần hỗ trợ gấp, gọi hotline 1900 8888.
      </p>
    </section>
  );
}

/* ============================================================================
   TRANG DASHBOARD
   ============================================================================ */
export default function DashboardPage() {
  const isMounted = useIsClient();
  const ready = useReady();
  const { user } = useAuth();

  // Kiểm tra cờ Mock Mode
  const isMockMode = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

  // Tra cứu tài khoản và giao dịch dựa trên userId của user đang đăng nhập (Mock Data)
  const currentUserId = user?.id || "usr_cust_01";
  const userAccounts = useMemo(() => getAccountsByUserId(currentUserId), [currentUserId]);
  const primaryAccount = userAccounts[0];
  const hasAccount = !!primaryAccount;
  const availableBalance = hasAccount ? primaryAccount.balance : 0;

  // State lưu số dư & STK lấy từ API Backend thật (kèm trạng thái loading Skeleton)
  const [realBalance, setRealBalance] = useState<number | null>(null);
  const [realAccountNumber, setRealAccountNumber] = useState<string | null>(null);
  const [isBalanceLoading, setIsBalanceLoading] = useState(!isMockMode);

  // Fetch số dư từ API thật khi NEXT_PUBLIC_USE_MOCK === "false"
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_USE_MOCK === "false") {
      setIsBalanceLoading(true);
      apiClient
        .getBalance()
        .then((res) => {
          if (res && typeof res.balance === "number") {
            setRealBalance(res.balance);
            if (res.account_number) {
              setRealAccountNumber(res.account_number);
            }
          }
        })
        .catch((err) => {
          console.warn("Không thể tải số dư từ Backend API, dùng fallback:", err);
        })
        .finally(() => {
          setIsBalanceLoading(false);
        });
    } else {
      setIsBalanceLoading(false);
    }
  }, [user]);

  // Số dư và STK cuối cùng hiển thị
  const finalBalance =
    !isMockMode && realBalance !== null ? realBalance : availableBalance;
  const finalAccountNumber =
    !isMockMode && realAccountNumber
      ? realAccountNumber
      : primaryAccount?.accountNumber;

  // Lấy danh sách giao dịch của user
  const _userTransactions = useMemo(
    () => getTransactionsByUserId(currentUserId),
    [currentUserId]
  );

  // 1. Dữ liệu chi tiêu từ mock/spending.ts (lấy tháng 05/2024 có sẵn 62 bản ghi thực tế)
  const spendingSummary = useMemo(() => {
    let summary = getSpendingSummaryByCategory("2024-05", "VND");
    if (!summary || summary.length === 0) {
      summary = getSpendingSummaryByCategory("2024-06", "VND");
    }
    return summary || [];
  }, []);

  // Tổng chi tiêu tháng
  const totalSpending = useMemo(() => {
    return spendingSummary.reduce((sum, item) => sum + item.totalAmount, 0);
  }, [spendingSummary]);

  // Dữ liệu chuẩn bị cho Donut Chart
  const donutChartData = useMemo(() => {
    if (spendingSummary.length === 0) return [];
    return spendingSummary.map((item) => ({
      category: item.category,
      name: CategoryNames[item.category] || item.category,
      value: item.totalAmount,
      percentage: totalSpending > 0 ? (item.totalAmount / totalSpending) * 100 : 0,
    }));
  }, [spendingSummary, totalSpending]);

  // Top 3 danh mục chi nhiều nhất và các danh mục còn lại
  const top3Categories = useMemo(() => donutChartData.slice(0, 3), [donutChartData]);
  const restCategories = useMemo(() => donutChartData.slice(3), [donutChartData]);

  // Danh mục đang được rê chuột vào (biểu đồ và danh sách dùng chung)
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const hovered = hoverIdx !== null ? donutChartData[hoverIdx] : null;

  // Số liệu dự báo suy ra từ FORECAST_DATA
  const forecastStats = useMemo(() => {
    const low = FORECAST_DATA.reduce((a, b) => (b.raw < a.raw ? b : a));
    const high = FORECAST_DATA.reduce((a, b) => (b.raw > a.raw ? b : a));
    const first = FORECAST_DATA[0];
    const last = FORECAST_DATA[FORECAST_DATA.length - 1];
    return { low, high, last, diff: last.raw - first.raw };
  }, []);

  // Số chạy
  const balanceShown = useCountUp(isBalanceLoading ? 0 : finalBalance);
  const spendingShown = useCountUp(18420000);

  // Lời chào theo giờ (chỉ tính ở client để không lệch với server)
  const now = isMounted ? new Date() : null;
  const hour = now ? now.getHours() : -1;
  const greeting =
    hour < 0 ? "Xin chào" : hour < 12 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  const todayText = now
    ? now.toLocaleDateString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label = "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  return (
    <div className="space-y-3">
      <style>{DASH_CSS}</style>

      {/* ======================================================== */}
      {/* Lời chào                                                 */}
      {/* ======================================================== */}
      <section
        className="db-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
        style={delay(0)}
      >
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-secondary/70 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] md:block"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="db-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Trợ lý AI đang sẵn sàng
              </span>
              <span className="min-h-[16px] text-[11px] capitalize text-neutral-500">{todayText}</span>
            </div>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              {greeting}, {user?.fullName || "Nguyễn Minh Anh"}
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              {hasAccount || !isMockMode ? (
                <>
                  Tuần này bạn tiết kiệm được nhiều hơn kế hoạch{" "}
                  <strong className="text-primary">3.200.000 ₫</strong>.
                </>
              ) : (
                "Tài khoản của bạn chưa được liên kết với dịch vụ thanh toán. Hãy liên hệ hỗ trợ để được giúp."
              )}
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/chat"
              className="db-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-600 md:text-sm"
            >
              Hỏi AI Assistant
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/spending"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary md:text-sm"
            >
              Xem chi tiêu
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4 thẻ tóm tắt                                            */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* Thẻ 1: Số dư */}
        <div className={`db-rise ${card}`} style={delay(80)}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <IconChip color={C.primary}>
                <Wallet size={18} weight="fill" />
              </IconChip>
              <p className={label}>Số dư khả dụng</p>
            </div>
          </div>

          <div className="mt-2 flex items-baseline gap-1">
            {!isMockMode && isBalanceLoading ? (
              <div className="py-0.5">
                <div className="h-7 w-36 animate-pulse rounded-md bg-neutral-200" />
              </div>
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-primary tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(Math.round(balanceShown))}
                </span>
                <span className="text-xs font-semibold text-neutral-700">₫</span>
              </>
            )}
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            {hasAccount || !isMockMode ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <TrendUp size={12} weight="bold" />
                +4.2% so với tháng trước
              </span>
            ) : (
              <span className="text-xs italic text-neutral-500">Chưa có tài khoản</span>
            )}
            {!isMockMode && isBalanceLoading ? (
              <span className="inline-block h-3 w-16 animate-pulse rounded bg-neutral-200" />
            ) : finalAccountNumber ? (
              <span className="font-mono text-[10px] text-neutral-400">{finalAccountNumber}</span>
            ) : (
              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
                Chưa có tài khoản
              </span>
            )}
          </div>
        </div>

        {/* Thẻ 2: Chi tiêu */}
        <div className={`db-rise ${card}`} style={delay(150)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.blue}>
              <Receipt size={18} weight="fill" />
            </IconChip>
            <p className={label}>Chi tiêu tháng này</p>
          </div>

          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
              {new Intl.NumberFormat("vi-VN").format(Math.round(spendingShown))}
            </span>
            <span className="text-xs font-semibold text-neutral-700">₫</span>
          </div>

          <div className="mt-2 space-y-1">
            <div
              className="h-1.5 w-full overflow-hidden rounded-sm bg-neutral-200"
              role="progressbar"
              aria-valuenow={61}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Đã dùng 61% hạn mức ngân sách"
            >
              <div
                className="h-full rounded-sm"
                style={{
                  width: ready ? "61%" : "0%",
                  backgroundColor: C.blue,
                  transition: "width 1.2s cubic-bezier(.22,.61,.36,1) .3s",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-600">
              <span>Đã dùng 61% hạn mức ngân sách</span>
              <span className="text-neutral-500">Còn 39%</span>
            </div>
          </div>
        </div>

        {/* Thẻ 3: Mục tiêu tích lũy */}
        <div className={`db-rise ${card}`} style={delay(220)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.yellow}>
              <Target size={18} weight="fill" />
            </IconChip>
            <p className={label}>Mục tiêu tích lũy</p>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(SAVINGS_TARGET)}
                </span>
                <span className="text-xs font-semibold text-neutral-700">₫</span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-emerald-700">
                Đạt {SAVINGS_PERCENT}% mục tiêu &quot;Mua xe mới&quot;
              </p>
              <p className="text-[11px] text-neutral-600">Đã có {formatCurrency(SAVINGS_SAVED)}</p>
            </div>
            <Ring percent={SAVINGS_PERCENT} color={C.yellow} ready={ready} size={54} stroke={6}>
              <span className="text-[11px] font-bold text-neutral-900">{SAVINGS_PERCENT}%</span>
            </Ring>
          </div>
        </div>

        {/* Thẻ 4: Bảo mật */}
        <div className={`db-rise ${card}`} style={delay(290)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.sage}>
              <ShieldCheck size={18} weight="fill" />
            </IconChip>
            <p className={label}>Bảo mật &amp; Cảnh báo</p>
          </div>

          <div className="mt-2 flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
              <span className="db-ring absolute inset-0 rounded-md" style={{ backgroundColor: `${C.sage}66` }} />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white">
                <ShieldCheck size={18} weight="fill" />
              </span>
            </span>
            <span className="text-base font-bold text-neutral-900">An toàn</span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-700">
            <Warning size={14} weight="fill" className="shrink-0" />
            <span>1 giao dịch chờ xác thực nhẹ</span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* Chi tiêu và dự đoán dòng tiền                            */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* 1. Chi tiêu theo danh mục */}
        <section
          className="db-rise flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
          style={delay(360)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.coral}>
                <ChartPieSlice size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">Chi tiêu tháng này</h3>
                <p className="text-[11px] text-neutral-600">Tiền của bạn đang đi vào những khoản nào</p>
              </div>
            </div>

            <Link
              href="/spending"
              className="group/link flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Chi tiết
              <CaretRight size={13} className="transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-3 grid grid-cols-1 items-center gap-3 md:grid-cols-2">
            {/* Donut */}
            <div className="relative flex h-[190px] w-full items-center justify-center">
              {isMounted ? (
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
                        onMouseEnter={(_: unknown, index: number) => setHoverIdx(index)}
                        onMouseLeave={() => setHoverIdx(null)}
                      >
                        {donutChartData.map((entry, index) => (
                          <Cell
                            key={`cell-${entry.category}-${index}`}
                            fill={SPENDING_COLORS[index % SPENDING_COLORS.length]}
                            fillOpacity={hoverIdx === null || hoverIdx === index ? 1 : 0.35}
                            style={{ transition: "fill-opacity .2s ease", cursor: "pointer" }}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Chữ giữa biểu đồ */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
                    {hovered ? (
                      <>
                        <span className="max-w-full truncate text-[11px] font-medium text-neutral-700">{hovered.name}</span>
                        <span className="text-sm font-bold tracking-tight text-neutral-900">{hovered.percentage.toFixed(1)}%</span>
                        <span className="text-[10px] text-neutral-500">{formatCurrency(hovered.value)}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[11px] font-medium text-neutral-700">Tổng cộng</span>
                        <span className="text-sm font-bold tracking-tight text-neutral-900">
                          {totalSpending > 0 ? (totalSpending / 1000000).toFixed(1) + " tr" : "0 ₫"}
                        </span>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="h-32 w-32 animate-pulse rounded-full border-8 border-neutral-200" />
              )}
            </div>

            {/* Top 3 danh mục chi nhiều nhất */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-700">Top 3 danh mục lớn nhất</span>
                <span className="text-[11px] font-semibold text-neutral-700">Tỷ lệ</span>
              </div>

              <div className="space-y-2.5">
                {top3Categories.map((item, index) => {
                  const color = SPENDING_COLORS[index % SPENDING_COLORS.length];
                  return (
                    <div
                      key={item.category}
                      className="-m-1.5 space-y-1.5 rounded-md p-1.5 transition-colors hover:bg-neutral-50"
                      onMouseEnter={() => setHoverIdx(index)}
                      onMouseLeave={() => setHoverIdx(null)}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <IconChip color={color} size={24}>
                            <CategoryIcon category={item.category} size={14} />
                          </IconChip>
                          <span className="max-w-[100px] truncate font-semibold text-neutral-900">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-neutral-900">{formatCurrency(item.value)}</span>
                          <span className="min-w-[36px] text-right text-[11px] font-bold text-neutral-700">
                            {item.percentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>

                      <div className="h-1.5 w-full overflow-hidden rounded-sm bg-neutral-200/80">
                        <div
                          className="h-full rounded-sm"
                          style={{
                            width: ready ? `${Math.min(100, Math.max(8, item.percentage))}%` : "0%",
                            backgroundColor: color,
                            transition: `width 1s cubic-bezier(.22,.61,.36,1) ${0.4 + index * 0.12}s`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {restCategories.length > 0 && (
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                  {restCategories.map((item, i) => {
                    const index = i + 3;
                    const color = SPENDING_COLORS[index % SPENDING_COLORS.length];
                    return (
                      <li
                        key={item.category}
                        className="flex items-center justify-between gap-2 text-[11px]"
                        onMouseEnter={() => setHoverIdx(index)}
                        onMouseLeave={() => setHoverIdx(null)}
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: color }} />
                          <span className="truncate text-neutral-700">{item.name}</span>
                        </span>
                        <span className="font-semibold text-neutral-900">{item.percentage.toFixed(1)}%</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
            <div className="flex items-center gap-2">
              <IconChip color={C.primary} size={22}>
                <Sparkle size={12} weight="fill" />
              </IconChip>
              <span>
                Bạn chi nhiều nhất cho <strong>{top3Categories[0]?.name || "Ăn uống"}</strong>.
              </span>
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Hợp lý</span>
          </div>
        </section>

        {/* 2. Dự đoán dòng tiền */}
        <section
          className="db-rise flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
          style={delay(430)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.teal}>
                <ChartLineUp size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">Dự đoán dòng tiền tháng tới</h3>
                <p className="text-[11px] text-neutral-600">Số dư dự kiến trong 5 tuần tới</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
              <Sparkle size={11} weight="fill" />
              Dự báo AI
            </span>
          </div>

          <div className="mt-3 h-[170px] w-full">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={FORECAST_DATA} margin={{ top: 12, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="db-forecast-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={C.primary} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={C.primary} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1EE" />
                  <XAxis
                    dataKey="week"
                    tick={{ fill: "#5E6662", fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: "#E1E7E2" }}
                  />
                  <YAxis
                    tick={{ fill: "#5E6662", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    domain={[120, 190]}
                    tickFormatter={(val) => `${val} tr`}
                  />
                  <ReferenceLine y={FORECAST_DATA[0].balance} stroke={C.slate} strokeDasharray="4 4" />
                  <RechartsTooltip content={<ForecastTooltip />} cursor={{ stroke: C.slate, strokeDasharray: "3 3" }} />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke={C.primary}
                    strokeWidth={2.5}
                    fill="url(#db-forecast-fill)"
                    animationDuration={1300}
                    dot={renderForecastDot}
                    activeDot={{ r: 6, fill: C.primary, stroke: "#FFFFFF", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse rounded-md bg-neutral-100/70" />
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0 w-4 border-t-2 border-dashed" style={{ borderColor: C.slate }} />
              Số dư hiện có
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: C.yellow }} />
              Ngày nhận lương
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: "Thấp nhất", color: C.coral, icon: <ArrowDown size={12} weight="bold" />, value: formatTr(forecastStats.low.raw), sub: forecastStats.low.week },
              { label: "Cao nhất", color: C.sage, icon: <ArrowUp size={12} weight="bold" />, value: formatTr(forecastStats.high.raw), sub: forecastStats.high.week },
              { label: "Cuối tháng", color: C.teal, icon: <CalendarCheck size={12} weight="bold" />, value: formatTr(forecastStats.last.raw), sub: "Dự kiến" },
            ].map((s) => (
              <div key={s.label} className="rounded-md bg-neutral-50 p-2">
                <div className="flex items-center gap-1.5">
                  <IconChip color={s.color} size={20}>
                    {s.icon}
                  </IconChip>
                  <span className="text-[11px] text-neutral-600">{s.label}</span>
                </div>
                <p className="mt-1 text-sm font-bold text-neutral-900">{s.value}</p>
                <p className="truncate text-[10px] text-neutral-500">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
            <div className="flex items-center gap-2">
              <IconChip color={C.primary} size={22}>
                <Info size={12} weight="bold" />
              </IconChip>
              <span>
                Đến cuối tháng, số dư dự kiến tăng thêm{" "}
                <strong className="text-primary">
                  {forecastStats.diff >= 0 ? "+" : "-"}
                  {formatCurrency(Math.abs(forecastStats.diff))}
                </strong>
                . Chỉ để tham khảo.
              </span>
            </div>
            <Link href="/forecast" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              Xem chi tiết
              <CaretRight size={13} />
            </Link>
          </div>
        </section>
      </div>

      {/* ======================================================== */}
      {/* Ưu đãi, lãi và hoàn tiền, tin ngân hàng                  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="db-rise" style={delay(500)}>
          <PromoCarousel now={now} />
        </div>
        <div className="db-rise" style={delay(570)}>
          <ProfitCard ready={ready} />
        </div>
        <div className="db-rise" style={delay(640)}>
          <NewsCard />
        </div>
      </div>
    </div>
  );
}