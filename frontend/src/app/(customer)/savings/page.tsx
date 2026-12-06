"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  Plus,
  Car,
  AirplaneTilt,
  ShieldCheck,
  PiggyBank,
  Calculator,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle,
  X,
  TrendUp,
  Target,
  Trash,
  Warning,
  ArrowsClockwise,
  Wallet,
  CalendarCheck,
  Coins,
} from "@phosphor-icons/react";
import { apiClient, getToken, type SavingsGoalItem } from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";

export interface SavingsGoal {
  id: string;
  name: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // YYYY-MM-DD
  status: "in_progress" | "completed";
  color: string;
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

const GOAL_PALETTE: string[] = [
  C.primary,
  C.teal,
  C.blue,
  C.sage,
  C.bronze,
  C.coral,
];

// CSS chuyển động đồng bộ với Dashboard + loang màu nền hệ thống
const SAVINGS_CSS = `
@keyframes sv-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes sv-ring { 0% { transform: scale(1); opacity: .45; } 80%,100% { transform: scale(2.2); opacity: 0; } }
@keyframes sv-shine { from { transform: translateX(-130%) skewX(-18deg); } to { transform: translateX(280%) skewX(-18deg); } }
@keyframes sv-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.06); } }
.sv-rise { opacity: 0; animation: sv-rise .55s cubic-bezier(.22,.61,.36,1) forwards; animation-delay: var(--d, 0ms); }
.sv-ring { animation: sv-ring 2s ease-out infinite; }
.sv-glow { animation: sv-glow 7.5s ease-in-out infinite; }
.sv-btn { position: relative; overflow: hidden; }
.sv-btn::after { content: ""; position: absolute; inset: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); transform: translateX(-130%) skewX(-18deg); }
.sv-btn:hover::after { animation: sv-shine .9s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .sv-rise { opacity: 1; animation: none; }
  .sv-ring, .sv-glow { animation: none; }
  .sv-btn:hover::after { animation: none; }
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
function useCountUp(target: number, duration = 1000) {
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

const getCategoryMeta = (category: string) => {
  const lower = category.toLowerCase();
  if (lower.includes("vehicle") || lower.includes("xe")) {
    return { label: "Mua xe", color: C.blue, icon: Car };
  }
  if (lower.includes("travel") || lower.includes("du lịch")) {
    return { label: "Du lịch", color: C.teal, icon: AirplaneTilt };
  }
  if (
    lower.includes("emergency") ||
    lower.includes("dự phòng") ||
    lower.includes("khẩn cấp")
  ) {
    return { label: "Quỹ dự phòng", color: C.sage, icon: ShieldCheck };
  }
  return {
    label: category === "general" ? "Tích lũy chung" : category,
    color: C.bronze,
    icon: Target,
  };
};

export default function SavingsPage() {
  const ready = useReady();

  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(5000000);
  const [selectedGoalId, setSelectedGoalId] = useState<string>("");

  // State cho Modal Nạp tiền
  const [depositModalGoal, setDepositModalGoal] = useState<SavingsGoal | null>(
    null
  );
  const [depositInput, setDepositInput] = useState<number>(2000000);

  // State cho Modal Tạo mục tiêu mới
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState<number>(50000000);
  const [newGoalDeadline, setNewGoalDeadline] = useState<string>("2026-12-31");
  const [newGoalCategory, setNewGoalCategory] = useState<string>("travel");
  const [customCategory, setCustomCategory] = useState<string>("");
  const [isCreating, setIsCreating] = useState<boolean>(false);

  // State thông báo Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Ánh xạ SavingsGoalItem -> SavingsGoal
  const mapGoalItem = (item: SavingsGoalItem, index = 0): SavingsGoal => {
    const catMeta = getCategoryMeta(item.category || "general");
    return {
      id: String(item.id),
      name: item.name,
      category: item.category || "general",
      targetAmount: item.target_amount,
      currentAmount: item.current_amount,
      deadline: item.deadline || "2026-12-31",
      status: item.status === "completed" ? "completed" : "in_progress",
      color:
        item.color || catMeta.color || GOAL_PALETTE[index % GOAL_PALETTE.length],
    };
  };

  // Gọi API lấy danh sách mục tiêu tiết kiệm từ Backend
  const fetchSavingsGoals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = getToken() || undefined;
      const data = await apiClient.getSavingsGoals(token);
      const mapped = data.map((item, idx) => mapGoalItem(item, idx));
      setGoals(mapped);
      if (mapped.length > 0) {
        setSelectedGoalId((prev) => prev || mapped[0].id);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Chưa tải được danh sách mục tiêu tiết kiệm từ máy chủ.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const token = getToken() || undefined;

    apiClient
      .getSavingsGoals(token)
      .then((data) => {
        if (!cancelled) {
          const mapped = data.map((item, idx) => mapGoalItem(item, idx));
          setGoals(mapped);
          setError(null);
          if (mapped.length > 0) {
            setSelectedGoalId((prev) => prev || mapped[0].id);
          }
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Chưa tải được danh sách mục tiêu tiết kiệm từ máy chủ.";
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
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
  };

  // 1. Tính toán tổng số tiền & số lượng hoàn thành
  const totalSaved = useMemo(() => {
    return goals.reduce((sum, g) => sum + g.currentAmount, 0);
  }, [goals]);

  const totalTarget = useMemo(() => {
    return goals.reduce((sum, g) => sum + g.targetAmount, 0);
  }, [goals]);

  const totalPercentage = useMemo(() => {
    return totalTarget > 0 ? Math.min(100, (totalSaved / totalTarget) * 100) : 0;
  }, [totalSaved, totalTarget]);

  const completedCount = useMemo(() => {
    return goals.filter(
      (g) => g.status === "completed" || g.currentAmount >= g.targetAmount
    ).length;
  }, [goals]);

  const savedShown = useCountUp(loading ? 0 : totalSaved);

  const calculateRemainingMonths = (deadline: string) => {
    try {
      const targetDate = new Date(deadline);
      const now = new Date();
      const diffMonths =
        (targetDate.getFullYear() - now.getFullYear()) * 12 +
        (targetDate.getMonth() - now.getMonth());
      return Math.max(1, diffMonths);
    } catch {
      return 3;
    }
  };

  // 3. Tính toán mô phỏng tiết kiệm
  const selectedGoal = useMemo(() => {
    return goals.find((g) => g.id === selectedGoalId) || goals[0] || null;
  }, [goals, selectedGoalId]);

  const simulationResult = useMemo(() => {
    if (!selectedGoal) return { monthsNeeded: 0, completionDate: "" };

    const remainingAmount = Math.max(
      0,
      selectedGoal.targetAmount - selectedGoal.currentAmount
    );

    if (remainingAmount === 0) {
      return { monthsNeeded: 0, completionDate: "Đã đủ mục tiêu" };
    }

    const monthsNeeded = Math.ceil(remainingAmount / monthlyDeposit);
    const date = new Date();
    date.setMonth(date.getMonth() + monthsNeeded);
    const completionDate = `tháng ${date.getMonth() + 1}/${date.getFullYear()}`;

    return { monthsNeeded, completionDate };
  }, [selectedGoal, monthlyDeposit]);

  // Nạp thêm tiền vào mục tiêu
  const handleConfirmDeposit = () => {
    if (!depositModalGoal) return;
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === depositModalGoal.id) {
          const updatedAmount = g.currentAmount + depositInput;
          const isCompleted = updatedAmount >= g.targetAmount;
          return {
            ...g,
            currentAmount: updatedAmount,
            status: isCompleted ? "completed" : g.status,
          };
        }
        return g;
      })
    );

    showToast(
      `Đã nạp thêm ${formatCurrency(depositInput)} vào mục tiêu "${
        depositModalGoal.name
      }".`
    );
    setDepositModalGoal(null);
  };

  // Tạo mục tiêu mới qua Backend API
  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalName.trim() || isCreating) return;

    const finalCategory =
      newGoalCategory === "custom" && customCategory.trim() !== ""
        ? customCategory.trim()
        : newGoalCategory;

    const catColor = getCategoryMeta(finalCategory).color;

    setIsCreating(true);
    try {
      const token = getToken() || undefined;
      const created = await apiClient.createSavingsGoal(
        {
          name: newGoalName.trim(),
          target_amount: newGoalTarget,
          deadline: newGoalDeadline || "2026-12-31",
          current_amount: 0,
          category: finalCategory,
          color: catColor,
        },
        token
      );

      const mappedGoal = mapGoalItem(created, goals.length);
      setGoals((prev) => [...prev, mappedGoal]);
      setSelectedGoalId((prev) => prev || mappedGoal.id);
      showToast(`Đã tạo mục tiêu mới: "${mappedGoal.name}".`);

      setIsCreateModalOpen(false);
      setNewGoalName("");
      setNewGoalTarget(50000000);
      setNewGoalDeadline("2026-12-31");
      setNewGoalCategory("travel");
      setCustomCategory("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Chưa tạo được mục tiêu tiết kiệm mới.";
      showToast(`Lỗi: ${msg}`);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteGoal = (id: string, name: string) => {
    if (
      confirm(
        `Bạn muốn xóa mục tiêu "${name}"? Tiền đã tích lũy trong mục này sẽ chuyển lại về tài khoản chính.`
      )
    ) {
      setGoals((prev) => prev.filter((g) => g.id !== id));
      showToast(`Đã xóa mục tiêu "${name}" và hoàn tiền về tài khoản.`);
      if (selectedGoalId === id) {
        const nextGoal = goals.find((g) => g.id !== id);
        setSelectedGoalId(nextGoal ? nextGoal.id : "");
      }
    }
  };

  // Class thẻ chuẩn đồng bộ 100% với Dashboard (không viền màu)
  const card =
    "relative flex flex-col rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md";
  const label =
    "text-[11px] font-semibold uppercase tracking-wider text-neutral-700";

  return (
    <div className="relative space-y-3">
      <style>{SAVINGS_CSS}</style>

      {/* Hiệu ứng loang màu nền dịu theo bảng màu hệ thống */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="sv-glow absolute -top-28 right-1/4 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.sage}22 0%, ${C.primary}12 55%, transparent 75%)`,
          }}
        />
        <div
          className="sv-glow absolute bottom-10 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${C.teal}1A 0%, ${C.blue}0D 55%, transparent 75%)`,
            animationDelay: "-3.8s",
          }}
        />
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 max-w-sm animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-start gap-2.5 rounded-lg bg-[#F4F9F6] p-3.5 text-primary shadow-lg ring-1 ring-emerald-200/70">
            <IconChip color={C.sage} size={24}>
              <CheckCircle size={14} weight="fill" />
            </IconChip>
            <div className="flex-1 text-xs font-semibold leading-snug">
              {toastMessage}
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Đóng thông báo"
              className="rounded-md p-1 transition-colors hover:bg-neutral-200/50 cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. Banner Tổng quan Tiết kiệm (Chuẩn Banner Dashboard)   */}
      {/* ======================================================== */}
      <section
        className="sv-rise relative overflow-hidden rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 md:px-4"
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
                <span className="sv-ring absolute inset-0 rounded-full bg-emerald-600/50" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Sổ tích lũy cá nhân
            </span>

            <h2 className="text-base font-bold tracking-tight text-neutral-900 md:text-lg">
              Các khoản tiết kiệm theo mục tiêu
            </h2>

            <p className="text-xs text-neutral-700 md:text-sm">
              {loading ? (
                "Đang tải danh sách các khoản tiết kiệm của bạn..."
              ) : goals.length > 0 ? (
                <>
                  Bạn đang duy trì{" "}
                  <strong className="text-primary">
                    {goals.length} mục tiêu
                  </strong>{" "}
                  và đã tích lũy được{" "}
                  <strong className="text-neutral-900">
                    {totalPercentage.toFixed(1)}%
                  </strong>{" "}
                  tổng số tiền dự kiến.
                </>
              ) : (
                "Tạo từng hũ tiết kiệm riêng cho chuyến đi, mua sắm hay quỹ dự phòng để dễ theo dõi mỗi tháng."
              )}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="sv-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-600 md:text-sm cursor-pointer"
            >
              <Plus size={15} weight="bold" />
              <span>Tạo mục tiêu</span>
            </button>
            <button
              type="button"
              onClick={fetchSavingsGoals}
              disabled={loading}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-neutral-900/10 transition-colors hover:bg-secondary disabled:opacity-60 md:text-sm cursor-pointer"
            >
              <ArrowsClockwise
                size={14}
                weight="bold"
                className={loading ? "animate-spin" : ""}
              />
              <span>Cập nhật</span>
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. 3 Thẻ tóm tắt (Đồng bộ 100% style thẻ Dashboard)      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Thẻ 1: Tổng đã tiết kiệm */}
        <div className={`sv-rise ${card}`} style={delay(80)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.primary}>
              <Wallet size={18} weight="fill" />
            </IconChip>
            <p className={label}>Tổng tiền đã để dành</p>
          </div>

          <div className="mt-2 flex items-baseline gap-1">
            {loading ? (
              <Skeleton className="h-7 w-40 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-primary tabular-nums md:text-2xl">
                  {new Intl.NumberFormat("vi-VN").format(Math.round(savedShown))}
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
                  width: ready && !loading ? `${totalPercentage}%` : "0%",
                  backgroundColor: C.primary,
                  transition: "width 1.1s cubic-bezier(.22,.61,.36,1) .25s",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-600">
              <span>Đạt {totalPercentage.toFixed(1)}% tổng kế hoạch</span>
              <span className="text-neutral-500">{goals.length} mục tiêu</span>
            </div>
          </div>
        </div>

        {/* Thẻ 2: Tổng mục tiêu dự kiến */}
        <div className={`sv-rise ${card}`} style={delay(150)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.teal}>
              <Coins size={18} weight="fill" />
            </IconChip>
            <p className={label}>Tổng mức cần đạt</p>
          </div>

          <div className="mt-2">
            {loading ? (
              <Skeleton className="h-7 w-36 rounded-md" />
            ) : (
              <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                {formatCurrency(totalTarget)}
              </span>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            Còn thiếu{" "}
            <strong className="text-neutral-800">
              {formatCurrency(Math.max(0, totalTarget - totalSaved))}
            </strong>{" "}
            để hoàn tất toàn bộ.
          </p>
        </div>

        {/* Thẻ 3: Tiến độ hoàn thành */}
        <div className={`sv-rise ${card}`} style={delay(220)}>
          <div className="flex items-center gap-2">
            <IconChip color={C.yellow}>
              <CalendarCheck size={18} weight="fill" />
            </IconChip>
            <p className={label}>Mục tiêu đã chạm đích</p>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            {loading ? (
              <Skeleton className="h-7 w-24 rounded-md" />
            ) : (
              <>
                <span className="text-xl font-bold tracking-tight text-neutral-900 tabular-nums md:text-2xl">
                  {completedCount}/{goals.length}
                </span>
                <span className="text-xs font-medium text-neutral-600">
                  mục tiêu hoàn thành
                </span>
              </>
            )}
          </div>

          <p className="mt-2 text-[11px] text-neutral-600">
            Có thể nạp thêm bất cứ lúc nào hoặc rút về khi cần.
          </p>
        </div>
      </div>

      {/* HIỂN THỊ LỖI NẾU GỌI API THẤT BẠI */}
      {error && (
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-red-50/90 p-3.5 text-red-800 ring-1 ring-red-200/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-xs">
            <IconChip color={C.coral} size={28}>
              <Warning size={15} weight="fill" />
            </IconChip>
            <div>
              <p className="font-bold">Chưa tải được danh sách tiết kiệm</p>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchSavingsGoals}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition-colors hover:bg-red-100 cursor-pointer"
          >
            <ArrowsClockwise size={14} weight="bold" />
            <span>Tải lại</span>
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. Danh sách các mục tiêu tiết kiệm (Không viền màu)     */}
      {/* ======================================================== */}
      <section className="space-y-2.5 pt-0.5">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <IconChip color={C.sage} size={28}>
              <PiggyBank size={16} weight="fill" />
            </IconChip>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                Các hũ tiết kiệm của bạn ({goals.length})
              </h3>
              <p className="text-[11px] text-neutral-600">
                Theo dõi số tiền đã góp và thời hạn dự kiến của từng khoản
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={`goal-skel-${i}`}
                className="space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
              >
                <div className="flex items-center gap-2.5">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <div className="space-y-2 rounded-md bg-neutral-50 p-2.5">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                  <Skeleton className="h-1.5 w-full rounded-sm" />
                </div>
                <div className="flex gap-1.5">
                  <Skeleton className="h-8 flex-1 rounded-md" />
                  <Skeleton className="h-8 flex-1 rounded-md" />
                  <Skeleton className="h-8 flex-1 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : goals.length === 0 ? (
          <div className="sv-rise space-y-2 rounded-lg bg-surface p-7 text-center shadow-sm ring-1 ring-neutral-900/5">
            <div className="mx-auto flex justify-center">
              <IconChip color={C.primary} size={40}>
                <PiggyBank size={22} weight="fill" />
              </IconChip>
            </div>
            <h4 className="text-sm font-bold text-neutral-900">
              Bạn chưa tạo mục tiêu tiết kiệm nào
            </h4>
            <p className="mx-auto max-w-sm text-xs text-neutral-600">
              Bấm &ldquo;Tạo mục tiêu&rdquo; ở trên để bắt đầu chia nhỏ các
              khoản để dành hàng tháng.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal, idx) => {
              const catMeta = getCategoryMeta(goal.category);
              const IconComponent = catMeta.icon;
              const chipColor = goal.color || catMeta.color;
              const percentage =
                goal.targetAmount > 0
                  ? Math.min(100, (goal.currentAmount / goal.targetAmount) * 100)
                  : 0;
              const remaining = Math.max(
                0,
                goal.targetAmount - goal.currentAmount
              );
              const remainingMonths = calculateRemainingMonths(goal.deadline);
              const isCompleted =
                goal.status === "completed" || percentage >= 100;
              const isSelected = selectedGoalId === goal.id;

              return (
                <div
                  key={goal.id}
                  style={delay(280 + idx * 60)}
                  className="sv-rise group relative flex flex-col justify-between space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => handleDeleteGoal(goal.id, goal.name)}
                    className="absolute top-3 right-3 rounded-md p-1 text-neutral-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-danger group-hover:opacity-100 cursor-pointer"
                    title="Xóa mục tiêu này"
                  >
                    <Trash size={14} weight="bold" />
                  </button>

                  {/* Tiêu đề & Hạn hoàn thành */}
                  <div className="flex items-start gap-2.5 pr-6">
                    <IconChip color={chipColor} size={34}>
                      <IconComponent size={18} weight="fill" />
                    </IconChip>
                    <div className="min-w-0">
                      <h4 className="truncate text-sm font-bold tracking-tight text-neutral-900">
                        {goal.name}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-700">
                          {catMeta.label}
                        </span>
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            <CheckCircle size={11} weight="fill" />
                            Đủ mục tiêu
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                            <Clock size={11} weight="bold" />
                            Còn {remainingMonths} tháng
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Số tiền & Thanh tiến độ */}
                  <div className="space-y-2 rounded-md bg-neutral-50 p-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                          Đã góp
                        </span>
                        <strong className="text-sm font-bold text-primary tabular-nums md:text-base">
                          {formatCurrency(goal.currentAmount)}
                        </strong>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                          Mục tiêu
                        </span>
                        <strong className="text-xs font-bold text-neutral-800 tabular-nums">
                          {formatCurrency(goal.targetAmount)}
                        </strong>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="h-1.5 w-full overflow-hidden rounded-sm bg-neutral-200/80">
                        <div
                          className="h-full rounded-sm"
                          style={{
                            width: ready
                              ? `${Math.max(4, percentage)}%`
                              : "0%",
                            backgroundColor: isCompleted ? C.sage : chipColor,
                            transition: `width 1s cubic-bezier(.22,.61,.36,1) ${
                              0.2 + idx * 0.08
                            }s`,
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-medium text-neutral-600">
                        <span>Đạt {percentage.toFixed(1)}%</span>
                        <span>
                          {isCompleted
                            ? "Đã hoàn tất"
                            : `Thiếu ${formatCurrency(remaining)}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3 Nút hành động */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDepositModalGoal(goal)}
                      className="flex min-h-[32px] flex-1 items-center justify-center gap-1 rounded-md bg-primary py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-primary-600 cursor-pointer"
                    >
                      <ArrowDownLeft size={13} weight="bold" />
                      <span>Nạp thêm</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(
                          `Đang xử lý yêu cầu rút tiền từ "${goal.name}" về tài khoản chính.`
                        )
                      }
                      className="flex min-h-[32px] flex-1 items-center justify-center gap-1 rounded-md bg-white py-1.5 text-[11px] font-semibold text-neutral-700 ring-1 ring-neutral-900/10 transition-colors hover:bg-neutral-50 cursor-pointer"
                    >
                      <ArrowUpRight size={13} weight="bold" />
                      <span>Rút về</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGoalId(goal.id);
                        showToast(`Đang tính thử tiến độ cho "${goal.name}".`);
                      }}
                      className={`flex min-h-[32px] flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-secondary font-bold text-primary"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70"
                      }`}
                    >
                      <Calculator size={13} weight="bold" />
                      <span>Tính thử</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* 4. Công cụ tính thử thời gian hoàn thành                 */}
      {/* ======================================================== */}
      {!loading && goals.length > 0 && (
        <section
          className="sv-rise space-y-3 rounded-lg bg-surface p-3.5 shadow-sm ring-1 ring-neutral-900/5"
          style={delay(430)}
        >
          <div className="flex flex-col justify-between gap-2.5 border-b border-neutral-100 pb-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <IconChip color={C.blue}>
                <Calculator size={18} weight="fill" />
              </IconChip>
              <div>
                <h3 className="text-sm font-bold tracking-tight text-neutral-900">
                  Tính thử thời gian đạt mục tiêu
                </h3>
                <p className="text-[11px] text-neutral-600">
                  Kéo thanh trượt để xem nếu mỗi tháng để dành thêm thì bao lâu
                  sẽ đủ tiền
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sim-goal-select"
                className="text-xs font-semibold text-neutral-600"
              >
                Chọn mục tiêu:
              </label>
              <select
                id="sim-goal-select"
                value={selectedGoalId}
                onChange={(e) => setSelectedGoalId(e.target.value)}
                className="min-h-[32px] max-w-[180px] truncate rounded-md bg-neutral-50 px-2.5 py-1 text-xs font-bold text-neutral-900 ring-1 ring-neutral-900/10 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-3">
            <div className="space-y-2.5 md:col-span-2">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="savings-slider"
                  className="text-xs font-bold text-neutral-800"
                >
                  Số tiền dự kiến góp mỗi tháng:
                </label>
                <span className="text-base font-extrabold tracking-tight text-primary tabular-nums md:text-lg">
                  {formatCurrency(monthlyDeposit)}
                  <span className="text-xs font-medium text-neutral-500">
                    /tháng
                  </span>
                </span>
              </div>

              <div className="space-y-1">
                <input
                  id="savings-slider"
                  type="range"
                  min={1000000}
                  max={20000000}
                  step={500000}
                  value={monthlyDeposit}
                  onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-neutral-200 accent-[#285C4D]"
                />
                <div className="flex justify-between text-[11px] font-semibold text-neutral-500">
                  <span>1 triệu ₫</span>
                  <span>10 triệu ₫</span>
                  <span>20 triệu ₫</span>
                </div>
              </div>
            </div>

            <div className="rounded-md bg-neutral-50 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                <TrendUp size={14} weight="bold" style={{ color: C.primary }} />
                <span>Thời gian dự kiến</span>
              </div>

              {selectedGoal &&
              selectedGoal.targetAmount <= selectedGoal.currentAmount ? (
                <div className="rounded-md bg-emerald-50 p-2 text-center text-xs font-semibold text-emerald-800">
                  Mục tiêu này đã đủ 100% số tiền!
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md bg-white shadow-2xs ring-1 ring-neutral-900/5">
                    <span className="text-lg font-extrabold leading-none text-primary tabular-nums">
                      {simulationResult.monthsNeeded}
                    </span>
                    <span className="mt-0.5 text-[9px] font-bold text-neutral-500">
                      THÁNG
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-500">
                      Dự kiến hoàn thành vào
                    </span>
                    <strong className="text-xs font-bold text-neutral-900 md:text-sm">
                      {simulationResult.completionDate}
                    </strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* MODAL: NẠP THÊM TIỀN                                     */}
      {/* ======================================================== */}
      {depositModalGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-sm space-y-3.5 rounded-lg bg-surface p-4 shadow-xl ring-1 ring-neutral-900/10">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <IconChip color={C.primary} size={26}>
                  <ArrowDownLeft size={15} weight="bold" />
                </IconChip>
                <h3 className="truncate pr-2 text-sm font-bold text-neutral-900">
                  Nạp vào: {depositModalGoal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDepositModalGoal(null)}
                aria-label="Đóng"
                className="rounded-md p-1 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-2.5">
              <label
                htmlFor="deposit-amount-input"
                className="block text-xs font-semibold text-neutral-700"
              >
                Chọn nhanh hoặc nhập số tiền muốn góp:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1000000, 2000000, 5000000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setDepositInput(amt)}
                    className={`rounded-md py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      depositInput === amt
                        ? "bg-primary text-white shadow-2xs"
                        : "bg-neutral-100 text-neutral-700 hover:bg-secondary hover:text-primary"
                    }`}
                  >
                    {formatCurrency(amt).replace(" ₫", "")}
                  </button>
                ))}
              </div>

              <input
                id="deposit-amount-input"
                type="number"
                value={depositInput}
                onChange={(e) => setDepositInput(Number(e.target.value))}
                step={500000}
                min={100000}
                className="min-h-[38px] w-full rounded-md bg-neutral-50 px-3 py-2 text-sm font-bold text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDepositModalGoal(null)}
                className="min-h-[36px] flex-1 rounded-md bg-white py-2 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-900/10 hover:bg-neutral-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeposit}
                className="min-h-[36px] flex-1 rounded-md bg-primary py-2 text-xs font-bold text-white hover:bg-primary-600 cursor-pointer"
              >
                Xác nhận nạp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: TẠO MỤC TIÊU MỚI                                  */}
      {/* ======================================================== */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <form
            onSubmit={handleCreateGoal}
            className="w-full max-w-sm space-y-3 rounded-lg bg-surface p-4 shadow-xl ring-1 ring-neutral-900/10"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
              <div className="flex items-center gap-2">
                <IconChip color={C.primary} size={26}>
                  <PiggyBank size={15} weight="fill" />
                </IconChip>
                <h3 className="text-sm font-bold text-neutral-900">
                  Tạo mục tiêu tiết kiệm mới
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                aria-label="Đóng"
                className="rounded-md p-1 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-2.5">
              <div>
                <label
                  htmlFor="goal-name-input"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Tên khoản tiết kiệm:
                </label>
                <input
                  id="goal-name-input"
                  type="text"
                  required
                  placeholder="Ví dụ: Du lịch Đà Lạt, Đổi xe máy..."
                  value={newGoalName}
                  onChange={(e) => setNewGoalName(e.target.value)}
                  className="min-h-[36px] w-full rounded-md bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="goal-target-input"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Số tiền cần đạt (VNĐ):
                </label>
                <input
                  id="goal-target-input"
                  type="number"
                  required
                  step={1000000}
                  min={1000000}
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(Number(e.target.value))}
                  className="min-h-[36px] w-full rounded-md bg-neutral-50 px-3 py-1.5 text-sm font-bold text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="goal-deadline-input"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Ngày dự kiến hoàn thành:
                </label>
                <input
                  id="goal-deadline-input"
                  type="date"
                  required
                  value={newGoalDeadline}
                  onChange={(e) => setNewGoalDeadline(e.target.value)}
                  className="min-h-[36px] w-full rounded-md bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="goal-category-select"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Nhóm mục tiêu:
                </label>
                <select
                  id="goal-category-select"
                  value={newGoalCategory}
                  onChange={(e) => setNewGoalCategory(e.target.value)}
                  className="min-h-[36px] w-full rounded-md bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="travel">Du lịch &amp; Trải nghiệm</option>
                  <option value="vehicle">Mua xe &amp; Di chuyển</option>
                  <option value="emergency">Quỹ dự phòng &amp; Khẩn cấp</option>
                  <option value="custom">Nhóm khác (Tự nhập)...</option>
                </select>
              </div>

              {newGoalCategory === "custom" && (
                <div className="animate-in fade-in slide-in-from-top-2">
                  <input
                    type="text"
                    required
                    placeholder="Nhập tên nhóm mục tiêu..."
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="min-h-[36px] w-full rounded-md bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-900 ring-1 ring-neutral-900/10 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2 border-t border-neutral-100 pt-2.5">
              <button
                type="button"
                disabled={isCreating}
                onClick={() => setIsCreateModalOpen(false)}
                className="min-h-[36px] flex-1 rounded-md bg-white py-2 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-900/10 hover:bg-neutral-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isCreating}
                className="min-h-[36px] flex-1 rounded-md bg-primary py-2 text-xs font-bold text-white hover:bg-primary-600 disabled:opacity-60 cursor-pointer"
              >
                {isCreating ? "Đang lưu..." : "Tạo mục tiêu"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}