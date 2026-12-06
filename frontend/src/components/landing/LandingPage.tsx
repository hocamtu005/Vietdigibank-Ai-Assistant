"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bank,
  ChatCircleDots,
  ShieldCheck,
  ChartPieSlice,
  ArrowRight,
  Sparkle,
  CheckCircle,
  Bell,
  PiggyBank,
  Headset,
  LockKey,
  CaretDown,
  ChartLineUp,
  Warning,
  List,
  X,
  Fingerprint,
  Check,
  Eye,
} from "@phosphor-icons/react";
import GradientWaves from "@/components/GradientWaves";

/* ============================================================================
   BẢNG MÀU (giữ nguyên như bản gốc)
   - Nền:        #FBFCF8
   - Chủ đạo:    #285C4D  (hover #224D40)
   - Xanh nhạt:  #E8F0D9, #DDEBCF
   - Xanh dương: #4C8DAE
   - Trung tính: neutral-*, emerald-* (chỉ dùng như bản gốc)
   ============================================================================ */

type IconType = React.ComponentType<{
  size?: number;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
}>;

/* ----------------------------------------------------------------------------
   DỮ LIỆU MINH HOẠ (một nguồn duy nhất để các khối hiển thị khớp nhau)
   -------------------------------------------------------------------------- */
const SPENDING = [
  { name: "Nhà ở", value: 5_000_000, color: "#285C4D" },
  { name: "Ăn uống", value: 3_420_000, color: "#4C8DAE" },
  { name: "Mua sắm", value: 2_150_000, color: "#285C4D99" },
  { name: "Hóa đơn", value: 1_850_000, color: "#4C8DAE99" },
  { name: "Di chuyển", value: 960_000, color: "#DDEBCF" },
  { name: "Giải trí", value: 720_000, color: "#285C4D33" },
];
const SPENDING_TOTAL = SPENDING.reduce((s, d) => s + d.value, 0);

const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`;

const NAV = [
  { href: "#tinh-nang", label: "Tính năng" },
  { href: "#xem-truc-quan", label: "Xem trực quan" },
  { href: "#cach-hoat-dong", label: "Cách hoạt động" },
  { href: "#an-toan", label: "An toàn" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
];

const CAPABILITIES = [
  "Hỏi số dư bằng một câu chat",
  "Giải thích giao dịch",
  "Cảnh báo giao dịch bất thường",
  "Phân tích chi tiêu theo danh mục",
  "Dự đoán dòng tiền tháng tới",
  "Tư vấn tiết kiệm",
  "Tư vấn vay và tính DTI",
  "Nhắc ngân sách, hạn thanh toán",
  "Báo cáo giao dịch nghi ngờ",
  "Chuyển sang nhân viên khi cần",
];

type ChatItem = {
  q: string;
  a: string;
  extra: "progress" | "actions" | "chip";
};
const CHAT_SCRIPT: ChatItem[] = [
  {
    q: "Tháng này tôi chi cho ăn uống hết bao nhiêu rồi?",
    a: "Từ đầu tháng bạn đã chi 3.420.000 ₫ cho ăn uống, vẫn còn 1.580.000 ₫ trong ngân sách đã định.",
    extra: "progress",
  },
  {
    q: "Giao dịch 12,8 triệu hôm qua là gì?",
    a: "Đó là thanh toán thẻ trực tuyến tại Điện máy Hưng Phát (Biên Hòa) lúc 02:14. Giao dịch này có dấu hiệu bất thường, bạn xác nhận giúp mình nhé.",
    extra: "actions",
  },
  {
    q: "Mỗi tháng tôi nên tiết kiệm bao nhiêu?",
    a: "Dựa trên thu nhập và chi tiêu thiết yếu 3 tháng gần nhất, bạn có thể tiết kiệm tối đa khoảng 2.500.000 ₫ mỗi tháng.",
    extra: "chip",
  },
];

const FEATURES: {
  icon: IconType;
  title: string;
  desc: string;
  chips: string[];
}[] = [
  {
    icon: ChatCircleDots,
    title: "Chat hỏi đáp với AI",
    desc: "Hỏi số dư, tìm lại một giao dịch, hiểu vì sao tiền bị trừ. Gõ có dấu hay không dấu, “500k” hay “2 củ” đều hiểu.",
    chips: ["Số dư", "Giải thích giao dịch", "Có nguồn số liệu"],
  },
  {
    icon: ShieldCheck,
    title: "Cảnh báo sớm rủi ro",
    desc: "Phát hiện giao dịch bất thường và nhắn bạn xác nhận trong vòng 60 giây, kèm lý do dễ hiểu.",
    chips: ["3 mức cảnh báo", "Là tôi / Không phải tôi"],
  },
  {
    icon: ChartPieSlice,
    title: "Quản lý chi tiêu rõ ràng",
    desc: "Tiền được tự động chia theo danh mục, so sánh với tháng trước và nhắc khi sắp vượt ngân sách.",
    chips: ["Biểu đồ danh mục", "Ngân sách 80% / 100%"],
  },
  {
    icon: ChartLineUp,
    title: "Dự đoán dòng tiền",
    desc: "Xem chi tiêu và số dư tháng tới kèm khoảng tin cậy, được nhắc sớm khi số dư có thể xuống thấp.",
    chips: ["Khoảng tin cậy", "Nhắc số dư thấp"],
  },
  {
    icon: PiggyBank,
    title: "Tiết kiệm và vay thông minh",
    desc: "Kéo thanh trượt để thử số tiền, kỳ hạn và thấy ngay khoản trả hằng tháng cùng tỷ lệ nợ trên thu nhập (DTI).",
    chips: ["Mục tiêu tiết kiệm", "Ước tính khoản vay"],
  },
  {
    icon: Headset,
    title: "Hỗ trợ từ nhân viên",
    desc: "Cần người thật? Một chạm để gửi yêu cầu, nhận mã theo dõi và được báo khi có cập nhật.",
    chips: ["Mã yêu cầu", "Theo dõi trạng thái"],
  },
];

const TABS: {
  id: "chat" | "alert" | "spend" | "forecast";
  label: string;
  icon: IconType;
  title: string;
  desc: string;
}[] = [
  {
    id: "chat",
    label: "Chat AI",
    icon: ChatCircleDots,
    title: "Hỏi như nhắn tin",
    desc: "Câu trả lời kèm thẻ, biểu đồ và nhãn nguồn số liệu để bạn tự kiểm tra.",
  },
  {
    id: "alert",
    label: "Cảnh báo",
    icon: Bell,
    title: "Cảnh báo có lý do rõ ràng",
    desc: "Mỗi cảnh báo có mức độ, lý do và hai nút phản hồi chỉ với một chạm.",
  },
  {
    id: "spend",
    label: "Chi tiêu",
    icon: ChartPieSlice,
    title: "Biết tiền đi đâu",
    desc: "Chi tiêu theo danh mục, nhóm nào chiếm nhiều nhất hiện ngay trên biểu đồ.",
  },
  {
    id: "forecast",
    label: "Dự đoán",
    icon: ChartLineUp,
    title: "Nhìn trước tháng tới",
    desc: "Dự đoán kèm khoảng tin cậy giúp bạn chủ động hơn trong việc chi tiêu.",
  },
];

const STEPS: { icon: IconType; title: string; desc: string }[] = [
  {
    icon: LockKey,
    title: "Đăng nhập an toàn",
    desc: "Phiên đăng nhập tự khoá sau 15 phút không hoạt động.",
  },
  {
    icon: ChatCircleDots,
    title: "Hỏi hoặc xem tổng quan",
    desc: "Gõ câu hỏi tiếng Việt hoặc mở Dashboard để nắm tình hình trong vài giây.",
  },
  {
    icon: Bell,
    title: "Nhận cảnh báo kịp thời",
    desc: "Giao dịch lạ, ngân sách sắp vượt, hạn thanh toán sắp tới.",
  },
  {
    icon: Headset,
    title: "Cần người thật thì chuyển nhân viên",
    desc: "Gửi yêu cầu một chạm và theo dõi trạng thái ngay trong ứng dụng.",
  },
];

const TRUST = [
  "Số liệu do hệ thống ngân hàng tính, AI chỉ diễn giải bằng lời dễ hiểu.",
  "AI không chuyển tiền và không tự khoá thẻ thay bạn.",
  "Thông tin định danh được che trước khi gửi cho AI.",
  "Mọi hội thoại và tư vấn vay đều được ghi nhật ký để kiểm tra.",
  "Chỉ bạn xem được dữ liệu của chính mình.",
];

const FAQS = [
  {
    q: "Trợ lý AI có thể chuyển tiền thay tôi không?",
    a: "Không. Trợ lý chỉ tra cứu, giải thích và gợi ý. Mọi giao dịch chuyển tiền đều do chính bạn thực hiện.",
  },
  {
    q: "Số liệu AI trả lời có đáng tin không?",
    a: "Số dư, giao dịch và chi tiêu đều do hệ thống ngân hàng tính. AI chỉ diễn giải bằng ngôn ngữ dễ hiểu và có nhãn nguồn số liệu để bạn tự kiểm tra.",
  },
  {
    q: "Tư vấn vay có phải là phê duyệt khoản vay không?",
    a: "Không. Đây là ước tính tham khảo về số tiền, khoản trả hằng tháng và tỷ lệ nợ trên thu nhập (DTI). Quyết định cuối cùng do bộ phận thẩm định.",
  },
  {
    q: "Khi nào tôi nhận được cảnh báo?",
    a: "Hệ thống phát hiện giao dịch bất thường và gửi cảnh báo trong vòng 60 giây, kèm lý do và hai nút “Là tôi” / “Không phải tôi”.",
  },
  {
    q: "Nếu AI không trả lời được thì sao?",
    a: "Bạn có thể chuyển sang nhân viên chỉ với một chạm, nhận mã yêu cầu và theo dõi trạng thái ngay trong ứng dụng.",
  },
  {
    q: "Dữ liệu cá nhân của tôi có được bảo vệ không?",
    a: "Thông tin định danh được che trước khi gửi cho AI, mỗi người chỉ xem được dữ liệu của chính mình và phiên đăng nhập tự hết hạn sau 15 phút không hoạt động.",
  },
];

/* ----------------------------------------------------------------------------
   CSS CHUYỂN ĐỘNG (không cần cài thêm thư viện)
   -------------------------------------------------------------------------- */
const GLOBAL_CSS = `
html { scroll-behavior: smooth; }
@keyframes vd-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes vd-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes vd-pop { from { opacity: 0; transform: translateY(10px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes vd-dots { 0%,80%,100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
@keyframes vd-ping { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.4); opacity: 0; } }
@keyframes vd-progress { from { width: 0; } to { width: 100%; } }
@keyframes vd-draw { to { stroke-dashoffset: 0; } }
@keyframes vd-seg { from { stroke-dasharray: 0 var(--c); } }
@keyframes vd-orbit { to { transform: rotate(360deg); } }
@keyframes vd-blob { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(22px,-18px) scale(1.1); } }
@keyframes vd-shine { from { transform: translateX(-130%) skewX(-20deg); } to { transform: translateX(260%) skewX(-20deg); } }
@keyframes vd-caret { 0%,50% { opacity: 1; } 51%,100% { opacity: 0; } }
.vd-float { animation: vd-float 6s ease-in-out infinite; }
.vd-float-slow { animation: vd-float 8s ease-in-out infinite; animation-delay: -2s; }
.vd-float-late { animation: vd-float 7s ease-in-out infinite; animation-delay: -4s; }
.vd-marquee-track { display: flex; width: max-content; animation: vd-marquee 38s linear infinite; }
.vd-marquee:hover .vd-marquee-track { animation-play-state: paused; }
.vd-pop { animation: vd-pop .45s ease-out both; }
.vd-dot { animation: vd-dots 1s ease-in-out infinite; }
.vd-ping { animation: vd-ping 1.8s ease-out infinite; }
.vd-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: vd-draw 1.6s ease-out .15s forwards; }
.vd-seg { animation: vd-seg 1.1s cubic-bezier(.22,.61,.36,1) both; }
.vd-orbit { animation: vd-orbit 26s linear infinite; }
.vd-orbit-rev { animation: vd-orbit 26s linear infinite reverse; }
.vd-blob { animation: vd-blob 11s ease-in-out infinite; }
.vd-blob-b { animation: vd-blob 14s ease-in-out infinite reverse; }
.vd-shine::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.28), transparent); animation: vd-shine 4.5s ease-in-out infinite; }
.vd-caret { animation: vd-caret 1s steps(1) infinite; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .vd-reveal { opacity: 1 !important; translate: none !important; scale: none !important; transform: none !important; }
  .vd-marquee-track { animation: none; }
  html { scroll-behavior: auto; }
}
`;

/* ----------------------------------------------------------------------------
   HOOK / TIỆN ÍCH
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

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useTypewriter(text: string, run: boolean, speed = 20) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!run) {
      setOut("");
      return;
    }
    let i = 0;
    setOut("");
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, run, speed]);
  return out;
}

function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "scale";
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const hidden =
    from === "left"
      ? "-translate-x-8"
      : from === "right"
        ? "translate-x-8"
        : from === "scale"
          ? "scale-95"
          : "translate-y-8";
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`vd-reveal transition-all duration-700 ease-out ${
        inView
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : `opacity-0 ${hidden}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1600,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {Math.round(val)}
      {suffix}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F0D9] text-[#285C4D] text-xs font-semibold">
        <Sparkle size={12} weight="fill" />
        {eyebrow}
      </span>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight">
        {title}
      </h2>
      {desc && <p className="text-sm sm:text-base text-neutral-600">{desc}</p>}
    </Reveal>
  );
}

/* ----------------------------------------------------------------------------
   HÌNH MINH HOẠ (vẽ bằng SVG/JSX)
   -------------------------------------------------------------------------- */
function Donut({ size = 120, stroke = 16 }: { size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="-rotate-90 shrink-0"
      role="img"
      aria-label="Biểu đồ chi tiêu theo danh mục"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#F5F5F5"
        strokeWidth={stroke}
      />
      {SPENDING.map((d, i) => {
        const len = (d.value / SPENDING_TOTAL) * c;
        const el = (
          <circle
            key={d.name}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(len - 2, 0)} ${c}`}
            strokeDashoffset={-acc}
            className="vd-seg"
            style={
              {
                ["--c" as string]: String(c),
                animationDelay: `${i * 110}ms`,
              } as React.CSSProperties
            }
          />
        );
        acc += len;
        return el;
      })}
    </svg>
  );
}

function ForecastChart() {
  const actual = [13.9, 15.2, 14.6, 15.8, 14.1];
  const forecast = 15.0;
  const lo = 13.8;
  const hi = 16.2;
  const W = 320;
  const H = 170;
  const padX = 22;
  const padTop = 16;
  const padBot = 28;
  const min = 12;
  const max = 18;
  const x = (i: number) => padX + (i * (W - 2 * padX)) / 5;
  const y = (v: number) =>
    padTop + (1 - (v - min) / (max - min)) * (H - padTop - padBot);
  const actualPath = actual
    .map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`)
    .join(" ");
  const fcPath = `M${x(4)},${y(actual[4])} L${x(5)},${y(forecast)}`;
  const band = `M${x(4)},${y(actual[4])} L${x(5)},${y(hi)} L${x(5)},${y(lo)} Z`;
  const months = ["T6", "T7", "T8", "T9", "T10", "T11"];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label="Biểu đồ chi tiêu 5 tháng và dự đoán tháng 11 kèm khoảng tin cậy"
    >
      {[0, 1, 2, 3].map((g) => (
        <line
          key={g}
          x1={padX}
          x2={W - padX}
          y1={padTop + (g * (H - padTop - padBot)) / 3}
          y2={padTop + (g * (H - padTop - padBot)) / 3}
          stroke="#E5E5E5"
          strokeDasharray="3 4"
        />
      ))}
      <path d={band} fill="#4C8DAE" fillOpacity={0.18} className="vd-pop" style={{ animationDelay: "1.2s" }} />
      <path
        d={actualPath}
        fill="none"
        stroke="#285C4D"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="vd-draw"
      />
      <path
        d={fcPath}
        fill="none"
        stroke="#4C8DAE"
        strokeWidth={3}
        strokeDasharray="5 5"
        strokeLinecap="round"
        className="vd-pop"
        style={{ animationDelay: "1.3s" }}
      />
      {actual.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={4} fill="#FFFFFF" stroke="#285C4D" strokeWidth={2.5} className="vd-pop" style={{ animationDelay: `${0.3 + i * 0.25}s` }} />
      ))}
      <circle cx={x(5)} cy={y(forecast)} r={5} fill="#4C8DAE" className="vd-pop" style={{ animationDelay: "1.4s" }} />
      {months.map((m, i) => (
        <text key={m} x={x(i)} y={H - 8} textAnchor="middle" fontSize={10} fill="#737373">
          {m}
        </text>
      ))}
      <text x={x(5)} y={y(hi) - 6} textAnchor="middle" fontSize={10} fontWeight={700} fill="#4C8DAE">
        ≈ 15,0 triệu
      </text>
    </svg>
  );
}

function PhoneFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-[286px] sm:w-[304px] rounded-[2.6rem] bg-neutral-900 p-2.5 shadow-2xl ring-1 ring-neutral-900/10 ${className}`}
    >
      <div className="absolute left-1/2 top-2.5 z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-neutral-900" />
      <div className="relative overflow-hidden rounded-[2.1rem] bg-white">
        {children}
      </div>
    </div>
  );
}

function HeroChat() {
  const reduce = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"user" | "typing" | "answer" | "hold">("user");
  const item = CHAT_SCRIPT[idx];
  const typed = useTypewriter(item.a, phase === "answer" || phase === "hold", 20);
  const text = reduce ? item.a : typed;
  const done = text.length >= item.a.length;

  useEffect(() => {
    if (reduce) {
      setPhase("hold");
      return;
    }
    let t: ReturnType<typeof setTimeout> | undefined;
    if (phase === "user") t = setTimeout(() => setPhase("typing"), 900);
    else if (phase === "typing") t = setTimeout(() => setPhase("answer"), 1100);
    else if (phase === "answer")
      t = setTimeout(() => setPhase("hold"), item.a.length * 20 + 300);
    else
      t = setTimeout(() => {
        setIdx((i) => (i + 1) % CHAT_SCRIPT.length);
        setPhase("user");
      }, 3400);
    return () => {
      if (t) clearTimeout(t);
    };
  }, [phase, idx, reduce, item.a.length]);

  const showAnswer = phase === "answer" || phase === "hold" || reduce;

  return (
    <PhoneFrame>
      {/* thanh trạng thái + tiêu đề */}
      <div className="pt-7 px-4 pb-3 border-b border-neutral-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
            <Sparkle size={18} weight="fill" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-900 leading-none">Trợ lý AI VietDigi</p>
            <p className="text-[10px] text-emerald-600 font-medium mt-0.5">● Trực tuyến sẵn sàng</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded">
          Demo
        </span>
      </div>

      {/* hội thoại */}
      <div className="h-[300px] px-3 py-3 space-y-2.5 text-xs bg-white overflow-hidden">
        <div key={`q-${idx}`} className="flex justify-end vd-pop">
          <div className="bg-[#E8F0D9] text-neutral-900 px-3.5 py-2 rounded-2xl rounded-tr-xs max-w-[85%] font-medium">
            {item.q}
          </div>
        </div>

        {phase === "typing" && !reduce && (
          <div className="flex justify-start vd-pop">
            <div className="bg-neutral-50 border border-neutral-200 px-3.5 py-2.5 rounded-2xl rounded-tl-xs flex items-center gap-1">
              {[0, 1, 2].map((d) => (
                <span key={d} className="vd-dot w-1.5 h-1.5 rounded-full bg-[#285C4D]" style={{ animationDelay: `${d * 160}ms` }} />
              ))}
            </div>
          </div>
        )}

        {showAnswer && (
          <div key={`a-${idx}`} className="flex justify-start vd-pop">
            <div className="bg-neutral-50 border border-neutral-200 text-neutral-800 p-3 rounded-2xl rounded-tl-xs max-w-[92%] space-y-2 leading-relaxed">
              <p>
                {text}
                {!done && <span className="vd-caret inline-block w-0.5 h-3 bg-[#285C4D] ml-0.5 align-middle" />}
              </p>
              {done && item.extra === "progress" && (
                <div className="space-y-1 vd-pop">
                  <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#285C4D] h-full w-[68%] rounded-full" />
                  </div>
                  <p className="text-[10px] text-neutral-500">Đã dùng 68% ngân sách ăn uống</p>
                </div>
              )}
              {done && item.extra === "actions" && (
                <div className="flex gap-2 vd-pop">
                  <span className="px-2.5 py-1 rounded-lg bg-[#285C4D] text-white text-[11px] font-semibold">Là tôi</span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#E8F0D9] text-[#285C4D] text-[11px] font-semibold">Không phải tôi</span>
                </div>
              )}
              {done && item.extra === "chip" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E8F0D9] text-[#285C4D] text-[11px] font-semibold vd-pop">
                  <PiggyBank size={13} weight="fill" /> Đặt mục tiêu tiết kiệm
                </span>
              )}
              <p className="text-[10px] text-neutral-400">Nguồn: hệ thống ngân hàng</p>
            </div>
          </div>
        )}
      </div>

      {/* ô nhập */}
      <div className="px-3 pb-4 pt-2 bg-white">
        <div className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2">
          <span className="text-[11px] text-neutral-400 flex-1">Nhập câu hỏi của bạn...</span>
          <span className="w-6 h-6 rounded-lg bg-[#285C4D] text-white flex items-center justify-center">
            <ArrowRight size={12} weight="bold" />
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ----------------------------------------------------------------------------
   NỘI DUNG CÁC TAB "XEM TRỰC QUAN"
   -------------------------------------------------------------------------- */
function ChatPanel() {
  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-end">
        <div className="bg-[#E8F0D9] px-4 py-2.5 rounded-2xl rounded-tr-xs font-medium max-w-[85%]">
          Tháng này tôi chi cho ăn uống hết bao nhiêu rồi?
        </div>
      </div>
      <div className="flex justify-start">
        <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-2xl rounded-tl-xs max-w-[92%] space-y-3">
          <p className="leading-relaxed text-neutral-800">
            Từ đầu tháng bạn đã chi <strong>{vnd(3_420_000)}</strong> cho ăn uống, vẫn còn <strong>{vnd(1_580_000)}</strong> trong ngân sách đã định.
          </p>
          <div className="rounded-xl bg-white border border-neutral-200 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-neutral-600">
              <span className="font-semibold text-neutral-800">Ăn uống</span>
              <span>68% / {vnd(5_000_000)}</span>
            </div>
            <div className="w-full bg-neutral-200 h-2 rounded-full overflow-hidden">
              <div className="bg-[#285C4D] h-full w-[68%] rounded-full" />
            </div>
          </div>
          <p className="text-[11px] text-neutral-400">Nguồn: hệ thống ngân hàng · Tháng 10/2026</p>
        </div>
      </div>
    </div>
  );
}

function AlertPanel() {
  const alerts = [
    {
      level: "Cao",
      badge: "bg-[#285C4D] text-white",
      title: "Giao dịch 12.800.000 ₫ lúc 02:14",
      desc: "Điện máy Hưng Phát, Biên Hòa. Ngoài khung giờ và nơi giao dịch thường ngày.",
      time: "Hôm qua",
      actions: true,
    },
    {
      level: "Trung bình",
      badge: "bg-[#4C8DAE] text-white",
      title: "3 đơn hàng liên tiếp trong 10 phút",
      desc: "Shopee Mall lúc 00:02, ngoài giờ mua sắm thường ngày của bạn.",
      time: "10/10",
      actions: false,
    },
    {
      level: "Thấp",
      badge: "bg-[#DDEBCF] text-[#285C4D]",
      title: "Giao dịch quốc tế đầu tiên",
      desc: "Amazon Prime Video, 189.000 ₫. Nhà cung cấp mới, số tiền nhỏ.",
      time: "19/10",
      actions: false,
    },
  ];
  return (
    <ul className="space-y-3">
      {alerts.map((a) => (
        <li key={a.title} className="relative rounded-2xl border border-neutral-200 bg-white p-4 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="relative inline-flex">
                {a.level === "Cao" && <span className="vd-ping absolute inset-0 rounded-full bg-[#285C4D]/40" />}
                <span className={`relative text-[10px] font-bold px-2 py-0.5 rounded-full ${a.badge}`}>{a.level}</span>
              </span>
              <p className="text-sm font-bold text-neutral-900">{a.title}</p>
            </div>
            <span className="text-[11px] text-neutral-400 shrink-0">{a.time}</span>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">{a.desc}</p>
          {a.actions && (
            <div className="flex gap-2 pt-1">
              <span className="px-3 py-1.5 rounded-lg bg-[#285C4D] text-white text-xs font-semibold">Là tôi</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#E8F0D9] text-[#285C4D] text-xs font-semibold">Không phải tôi</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function SpendPanel() {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative">
        <Donut size={150} stroke={20} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Tháng này</span>
          <span className="text-sm font-extrabold text-[#285C4D]">{vnd(SPENDING_TOTAL)}</span>
        </div>
      </div>
      <ul className="w-full space-y-2.5">
        {SPENDING.map((d, i) => {
          const pct = Math.round((d.value / SPENDING_TOTAL) * 100);
          return (
            <li key={d.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-semibold text-neutral-800">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="text-neutral-600">{vnd(d.value)} · {pct}%</span>
              </div>
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${pct}%`, background: d.color, transitionDelay: `${i * 80}ms` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ForecastPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-neutral-600">
        <span className="font-semibold text-neutral-800">Chi tiêu 5 tháng gần nhất (triệu ₫)</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#4C8DAE]" /> Dự đoán T11</span>
      </div>
      <ForecastChart />
      <p className="text-[11px] text-neutral-400">Vùng xanh dương là khoảng tin cậy. Dự đoán chỉ mang tính tham khảo.</p>
    </div>
  );
}

function Showcase() {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % TABS.length), 5500);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  const tab = TABS[active];
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* danh sách tab */}
      <div role="tablist" aria-label="Xem trước ứng dụng" className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1">
        {TABS.map((t, i) => {
          const Icon = t.icon;
          const on = i === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`relative text-left rounded-2xl border px-4 py-3.5 transition-all shrink-0 lg:shrink min-w-[150px] lg:min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D] ${
                on
                  ? "bg-white border-[#285C4D]/40 shadow-sm"
                  : "bg-transparent border-neutral-200 hover:bg-white/70"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${on ? "bg-[#285C4D] text-white" : "bg-[#E8F0D9] text-[#285C4D]"}`}>
                  <Icon size={20} weight="fill" />
                </span>
                <span className="font-bold text-sm text-neutral-900">{t.label}</span>
              </span>
              <span className={`hidden lg:grid transition-all duration-300 ${on ? "grid-rows-[1fr] mt-2 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <span className="overflow-hidden text-xs text-neutral-600 leading-relaxed">{t.desc}</span>
              </span>
              {on && (
                <span className="absolute left-4 right-4 bottom-1.5 h-0.5 rounded-full bg-neutral-100 overflow-hidden">
                  <span
                    key={`${active}-${paused}`}
                    className="block h-full bg-[#285C4D] rounded-full"
                    style={{
                      animation: reduce ? "none" : "vd-progress 5.5s linear forwards",
                      animationPlayState: paused ? "paused" : "running",
                      width: reduce ? "100%" : undefined,
                    }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* khung xem trước */}
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-neutral-200 bg-white shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 bg-neutral-50/80">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            <span className="ml-3 text-[11px] text-neutral-500 font-medium">VietDigiBank · {tab.title}</span>
          </div>
          <div role="tabpanel" key={tab.id} className="p-5 sm:p-6 min-h-[330px] vd-pop">
            {tab.id === "chat" && <ChatPanel />}
            {tab.id === "alert" && <AlertPanel />}
            {tab.id === "spend" && <SpendPanel />}
            {tab.id === "forecast" && <ForecastPanel />}
          </div>
        </div>
      </div>
    </div>
  );
}

function BankCard() {
  return (
    <div className="relative w-[280px] sm:w-[320px] aspect-[1.586] rounded-2xl bg-gradient-to-br from-[#285C4D] to-[#224D40] text-white p-5 shadow-2xl overflow-hidden vd-shine rotate-[-6deg] border border-white/15">
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#4C8DAE]/30" />
      <div className="absolute -left-12 -bottom-12 w-44 h-44 rounded-full bg-[#DDEBCF]/15" />
      <div className="relative flex items-center justify-between">
        <span className="flex items-center gap-2 font-bold text-sm">
          <Bank size={18} weight="fill" /> VietDigiBank
        </span>
        <Fingerprint size={22} weight="fill" className="opacity-80" />
      </div>
      <div className="relative mt-8 space-y-1">
        <p className="text-[10px] uppercase tracking-wider opacity-70">Số dư khả dụng</p>
        <p className="text-2xl font-extrabold tracking-tight">150.500.000 ₫</p>
      </div>
      <div className="relative mt-5 flex items-end justify-between text-[11px] opacity-90">
        <span className="tracking-[0.2em]">•••• •••• •••• 4417</span>
        <span className="font-semibold">NGUYEN MINH ANH</span>
      </div>
    </div>
  );
}

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`rounded-2xl border bg-white transition-colors ${open ? "border-[#285C4D]/40" : "border-neutral-200"}`}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D] rounded-2xl"
      >
        <span className="font-semibold text-sm sm:text-base text-neutral-900">{q}</span>
        <CaretDown size={18} weight="bold" className={`shrink-0 text-[#285C4D] transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TRANG CHỦ
   ============================================================================ */
export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { ref: stepsRef, inView: stepsInView } = useInView<HTMLDivElement>(0.3);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 8);
        setProgress(h > 0 ? Math.min(1, y / h) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FBFCF8] text-neutral-900 font-sans selection:bg-[#DDEBCF] selection:text-[#285C4D] flex flex-col justify-between">
      <style>{GLOBAL_CSS}</style>

      {/* ========================================================
          1. HEADER
         ======================================================== */}
      <header
        className={`sticky top-0 z-30 bg-[#FBFCF8]/90 backdrop-blur-md border-b transition-shadow ${
          scrolled ? "border-neutral-200 shadow-sm" : "border-neutral-200/80"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D] rounded-lg"
          >
            <div className="w-10 h-10 rounded-xl bg-[#285C4D] flex items-center justify-center text-white shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:rotate-[-6deg]">
              <Bank size={24} weight="fill" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-neutral-900">
                VietDigi<span className="text-[#285C4D]">Bank</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-neutral-500">
                Ngân hàng số cá nhân
              </span>
            </div>
          </Link>

          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-neutral-600 hover:text-[#285C4D] hover:bg-[#E8F0D9]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D]"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-sm font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D]"
            >
              Đăng nhập
            </Link>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 rounded-xl border border-neutral-200 flex items-center justify-center text-[#285C4D] hover:bg-[#E8F0D9]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D]"
            >
              {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
            </button>
          </div>
        </div>

        {/* menu di động */}
        <div className={`lg:hidden grid transition-all duration-300 ${menuOpen ? "grid-rows-[1fr] border-t border-neutral-200/80" : "grid-rows-[0fr]"}`}>
          <nav aria-label="Điều hướng di động" className="overflow-hidden">
            <div className="px-4 py-3 grid gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-neutral-700 hover:bg-[#E8F0D9]/60"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </nav>
        </div>

        {/* thanh tiến trình cuộn */}
        <div className="absolute bottom-0 left-0 h-0.5 w-full bg-[#285C4D] origin-left" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>

      <main>
        {/* ========================================================
            2. HERO
           ======================================================== */}
        <section className="relative overflow-hidden pt-8 pb-16 sm:pt-16 sm:pb-24 border-b border-neutral-200/70">
          <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
            <GradientWaves
              horizonColor="#285C4D"
              waveColor="#4C8DAE"
              crestColor="#DDEBCF"
              backgroundColor="transparent"
              speed={0.15}
              amplitude={0.9}
              swell={18}
              turbulence={12}
              tilt={60}
              zoom={1}
              height={5}
              quality="medium"
              mouseInteraction={false}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
              {/* Cột chữ */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <Reveal>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F0D9] text-[#285C4D] text-xs font-semibold shadow-2xs">
                    <Sparkle size={14} weight="fill" />
                    <span>Trợ lý tài chính tích hợp sẵn</span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#285C4D] tracking-tight leading-tight">
                    Quản lý tiền của bạn <br className="hidden sm:inline" />
                    dễ dàng hơn mỗi ngày
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    Theo dõi chi tiêu rõ ràng, nhận cảnh báo khi có giao dịch lạ và được AI tư vấn mọi lúc bạn cần. Không còn phải đau đầu ghi chép sổ sách.
                  </p>
                </Reveal>

                <Reveal delay={300}>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                    <Link
                      href="/login"
                      className="group w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-xl bg-[#285C4D] hover:bg-[#224D40] text-white text-base font-bold shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-2.5 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D]"
                    >
                      <span>Bắt đầu sử dụng</span>
                      <ArrowRight size={18} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <a
                      href="#xem-truc-quan"
                      className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-xl border border-[#285C4D]/30 bg-white/70 text-[#285C4D] text-base font-semibold hover:bg-white transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#285C4D]"
                    >
                      Xem trực quan
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-neutral-500">
                    Miễn phí mở tài khoản • Dùng thử ngay không cần thẻ
                  </p>
                </Reveal>

                <Reveal delay={400}>
                  <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-700">
                    {["Trả lời tiếng Việt có dấu và không dấu", "Cảnh báo trong 60 giây", "AI không chuyển tiền thay bạn"].map((t) => (
                      <li key={t} className="inline-flex items-center gap-1.5">
                        <CheckCircle size={16} weight="fill" className="text-[#285C4D]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* Cột minh hoạ */}
              <Reveal from="scale" delay={200} className="lg:col-span-5">
                <div className="relative max-w-md mx-auto py-4">
                  {/* vòng nền */}
                  <div className="absolute inset-x-6 top-10 bottom-10 rounded-[3rem] bg-[#E8F0D9]/70 blur-2xl" aria-hidden="true" />

                  <HeroChat />

                  {/* thẻ nổi: số dư */}
                  <div className="hidden sm:block absolute -left-10 top-8 vd-float">
                    <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl border border-neutral-200/90 p-3 w-44">
                      <span className="text-[10px] uppercase font-semibold text-neutral-500 tracking-wider">Số dư khả dụng</span>
                      <p className="text-base font-bold text-[#285C4D]">150.500.000 ₫</p>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                        <CheckCircle size={13} weight="fill" />
                        <span>An toàn</span>
                      </div>
                    </div>
                  </div>

                  {/* thẻ nổi: cảnh báo */}
                  <div className="hidden sm:block absolute -right-8 top-40 vd-float-slow">
                    <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl border border-neutral-200/90 p-3 w-52 flex items-start gap-2.5">
                      <span className="relative shrink-0 mt-0.5">
                        <span className="vd-ping absolute inset-0 rounded-lg bg-[#285C4D]/40" />
                        <span className="relative w-8 h-8 rounded-lg bg-[#285C4D] text-white flex items-center justify-center">
                          <Warning size={16} weight="fill" />
                        </span>
                      </span>
                      <div>
                        <p className="text-xs font-bold text-neutral-900 leading-tight">Phát hiện giao dịch lạ</p>
                        <p className="text-[10px] text-neutral-500 mt-0.5">12.800.000 ₫ · 02:14 · Biên Hòa</p>
                      </div>
                    </div>
                  </div>

                  {/* thẻ nổi: chi tiêu */}
                  <div className="hidden sm:block absolute -left-6 bottom-6 vd-float-late">
                    <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl border border-neutral-200/90 p-3 flex items-center gap-3">
                      <div className="relative">
                        <Donut size={58} stroke={9} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-semibold text-neutral-500 tracking-wider">Chi tiêu tháng này</p>
                        <p className="text-sm font-bold text-neutral-900">{vnd(SPENDING_TOTAL)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. DẢI NĂNG LỰC (chạy ngang)
           ======================================================== */}
        <section aria-label="Những việc trợ lý làm được" className="vd-marquee overflow-hidden border-b border-neutral-200/70 bg-white py-4">
          <div className="vd-marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={copy === 1}>
                {CAPABILITIES.map((c) => (
                  <li key={`${copy}-${c}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBFCF8] border border-neutral-200 text-sm font-medium text-neutral-700 whitespace-nowrap">
                    <Sparkle size={13} weight="fill" className="text-[#285C4D]" />
                    {c}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ========================================================
            4. SỐ LIỆU NỔI BẬT
           ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: <CountUp to={60} prefix="< " suffix=" giây" />, label: "Gửi cảnh báo giao dịch bất thường" },
              { value: <CountUp to={100} suffix="%" />, label: "Số liệu lấy từ hệ thống, AI chỉ diễn giải" },
              { value: <span>24/7</span>, label: "Trợ lý luôn sẵn sàng trả lời bạn" },
              { value: <CountUp to={15} suffix=" phút" />, label: "Tự đăng xuất khi không hoạt động" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="h-full rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 text-center hover:border-[#285C4D]/40 transition-colors">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#285C4D] tracking-tight">{s.value}</p>
                  <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 leading-snug">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ========================================================
            5. TÍNH NĂNG (LƯỚI 3 CỘT)
           ======================================================== */}
        <section id="tinh-nang" className="scroll-mt-24 py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Tính năng"
            title="Những việc VietDigiBank làm giúp bạn"
            desc="Tập trung giải quyết các nhu cầu tài chính cơ bản một cách nhanh nhất, không rườm rà."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={(i % 3) * 100}>
                  <article className="group relative h-full bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs hover:border-[#285C4D]/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-3.5 overflow-hidden">
                    <span className="absolute inset-x-0 top-0 h-1 bg-[#285C4D] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" aria-hidden="true" />
                    <div className="w-12 h-12 rounded-xl bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center transition-all duration-300 group-hover:bg-[#285C4D] group-hover:text-white group-hover:rotate-[-6deg]">
                      <Icon size={26} weight="fill" />
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900">{f.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{f.desc}</p>
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {f.chips.map((c) => (
                        <li key={c} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E8F0D9] text-[#285C4D]">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ========================================================
            6. XEM TRỰC QUAN (TAB TỰ CHẠY)
           ======================================================== */}
        <section id="xem-truc-quan" className="scroll-mt-24 py-14 sm:py-20 bg-[#E8F0D9]/45 border-y border-neutral-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionHeading
              eyebrow="Xem trực quan"
              title="Mọi thứ hiện rõ chỉ trong một màn hình"
              desc="Chọn từng mục để xem cách ứng dụng hiển thị. Nội dung tự chuyển sau vài giây."
            />
            <Reveal>
              <Showcase />
            </Reveal>
          </div>
        </section>

        {/* ========================================================
            7. CÁCH HOẠT ĐỘNG
           ======================================================== */}
        <section id="cach-hoat-dong" className="scroll-mt-24 py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Cách hoạt động"
            title="Bắt đầu chỉ với bốn bước"
            desc="Từ lúc đăng nhập đến khi cần người thật hỗ trợ, mọi thứ đều nằm trong một ứng dụng."
          />
          <div ref={stepsRef} className="relative">
            {/* đường nối (màn hình lớn) */}
            <div className="hidden lg:block absolute left-[12.5%] right-[12.5%] top-7 h-0.5 bg-neutral-200" aria-hidden="true">
              <div className="h-full bg-[#285C4D] transition-all duration-[1600ms] ease-out" style={{ width: stepsInView ? "100%" : "0%" }} />
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title}>
                    <Reveal delay={i * 140} className="relative flex lg:flex-col items-start lg:items-center gap-4 lg:text-center">
                      <span className="relative z-10 w-14 h-14 shrink-0 rounded-2xl bg-white border-2 border-[#285C4D] text-[#285C4D] flex items-center justify-center shadow-sm">
                        <Icon size={26} weight="fill" />
                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#285C4D] text-white text-[11px] font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-bold text-neutral-900">{s.title}</h3>
                        <p className="text-sm text-neutral-600 leading-relaxed">{s.desc}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ========================================================
            8. AN TOÀN
           ======================================================== */}
        <section id="an-toan" className="scroll-mt-24 py-14 sm:py-20 bg-white border-y border-neutral-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Reveal className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F0D9] text-[#285C4D] text-xs font-semibold">
                  <ShieldCheck size={13} weight="fill" /> An toàn và minh bạch
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight">
                  AI hỗ trợ bạn, quyết định vẫn là của bạn
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Chúng tôi thiết kế để bạn luôn kiểm soát được tiền của mình và biết con số đến từ đâu.
                </p>
              </Reveal>
              <ul className="space-y-3">
                {TRUST.map((t, i) => (
                  <li key={t}>
                    <Reveal delay={i * 90} from="left" className="flex items-start gap-3">
                      <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-[#285C4D] text-white flex items-center justify-center">
                        <Check size={13} weight="bold" />
                      </span>
                      <span className="text-sm sm:text-base text-neutral-800 leading-relaxed">{t}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* hình khiên + quỹ đạo */}
            <Reveal from="scale">
              <div className="relative mx-auto w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]" aria-hidden="true">
                <div className="absolute inset-0 rounded-full border border-dashed border-[#285C4D]/30" />
                <div className="absolute inset-8 rounded-full border border-[#285C4D]/20 bg-[#E8F0D9]/50" />
                <div className="absolute inset-16 rounded-full bg-[#DDEBCF]/70" />
                <div className="absolute inset-0 vd-orbit">
                  {[
                    { icon: LockKey, pos: "left-1/2 -top-5 -translate-x-1/2" },
                    { icon: Fingerprint, pos: "right-[-14px] top-1/2 -translate-y-1/2" },
                    { icon: Eye, pos: "left-1/2 -bottom-5 -translate-x-1/2" },
                    { icon: Bell, pos: "left-[-14px] top-1/2 -translate-y-1/2" },
                  ].map(({ icon: Icon, pos }, i) => (
                    <span key={i} className={`absolute ${pos}`}>
                      <span className="vd-orbit-rev block w-11 h-11 rounded-xl bg-white border border-neutral-200 shadow-md text-[#285C4D] flex items-center justify-center">
                        <Icon size={22} weight="fill" />
                      </span>
                    </span>
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <span className="vd-ping absolute inset-0 rounded-3xl bg-[#285C4D]/30" />
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#285C4D] text-white flex items-center justify-center shadow-xl">
                      <ShieldCheck size={52} weight="fill" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================
            9. HỎI ĐÁP
           ======================================================== */}
        <section id="hoi-dap" className="scroll-mt-24 py-14 sm:py-20 max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Hỏi đáp" title="Những câu bạn có thể đang thắc mắc" />
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <FaqItem q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ========================================================
            10. KÊU GỌI HÀNH ĐỘNG
           ======================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20">
          <Reveal from="scale">
            <div className="relative overflow-hidden rounded-3xl bg-[#285C4D] text-white px-6 sm:px-12 py-12 sm:py-16">
              <div className="vd-blob absolute -left-16 -top-20 w-72 h-72 rounded-full bg-[#4C8DAE]/35 blur-2xl" aria-hidden="true" />
              <div className="vd-blob-b absolute right-0 -bottom-24 w-80 h-80 rounded-full bg-[#DDEBCF]/20 blur-2xl" aria-hidden="true" />
              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="space-y-5 text-center lg:text-left">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                    Sẵn sàng quản lý tiền gọn gàng hơn?
                  </h2>
                  <p className="text-sm sm:text-base text-[#E8F0D9] leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Đăng nhập để xem Dashboard, trò chuyện với trợ lý AI và nhận cảnh báo ngay khi có giao dịch lạ.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                    <Link
                      href="/login"
                      className="group w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#E8F0D9] text-[#285C4D] text-base font-bold shadow-sm transition-colors inline-flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Bắt đầu sử dụng</span>
                      <ArrowRight size={18} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <span className="text-xs text-[#E8F0D9]">Miễn phí mở tài khoản • Không cần thẻ</span>
                  </div>
                </div>
                <div className="relative flex justify-center py-4">
                  <div className="vd-float">
                    <BankCard />
                  </div>
                  <div className="hidden sm:flex absolute right-2 bottom-0 vd-float-slow items-center gap-1.5 bg-white text-[#285C4D] text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg">
                    <CheckCircle size={14} weight="fill" /> Tài khoản được bảo vệ
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ========================================================
          11. FOOTER
         ======================================================== */}
      <footer className="border-t border-neutral-200 bg-white pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-neutral-100">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#285C4D] text-white flex items-center justify-center">
                  <Bank size={16} weight="fill" />
                </div>
                <span className="font-bold text-neutral-900">VietDigiBank</span>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
                Trợ lý tài chính cá nhân giúp bạn theo dõi chi tiêu, nhận cảnh báo sớm và ra quyết định tiền bạc tự tin hơn.
              </p>
            </div>
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Khám phá</p>
              <ul className="space-y-2 text-sm text-neutral-700">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="hover:text-[#285C4D] transition-colors">{n.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Hỗ trợ</p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="flex items-center gap-2"><Headset size={16} weight="fill" className="text-[#285C4D]" /> Hotline: 1900 8888</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16} weight="fill" className="text-[#285C4D]" /> Báo cáo giao dịch nghi ngờ ngay trong ứng dụng</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <span>© 2026 VietDigiBank. Mọi quyền được bảo lưu.</span>
            <span>Dữ liệu hiển thị trên trang này chỉ mang tính minh hoạ.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}