"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  MagnifyingGlass,
  CheckCircle,
  Warning,
  User,
  X,
  Eye,
  Check,
  ShieldCheck,
  ArrowsClockwise,
  CodeBlock,
  ChatCircleDots,
  LockKey,
  CaretRight,
  SpinnerGap,
  Cpu,
  FileCode,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";
import { apiClient, getToken, type AuditLogItem } from "@/lib/api-client";

// Ánh xạ nhãn tiếng Việt cho Intent
const INTENT_LABELS: Record<string, string> = {
  spending_analysis: "Phân tích chi tiêu",
  loan_advice: "Tư vấn gói vay",
  fraud_inquiry: "Cảnh báo gian lận",
  check_balance: "Tra cứu số dư",
  savings_goal: "Mục tiêu tiết kiệm",
  investment_advice: "Tư vấn đầu tư",
  budget_limit: "Quản lý ngân sách",
  transfer_query: "Tra cứu giao dịch",
  card_lock: "Khóa thẻ khẩn cấp",
  promotions: "Tra cứu ưu đãi",
};

export default function ChatAuditLogPage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Quyền truy cập: Cán bộ Tuân thủ (Compliance) hoặc Quản trị Hệ thống (System Admin)
  const isCompliance = userRoles.includes("compliance") || userRoles.includes("system_admin");

  // State dữ liệu từ Backend
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isForbidden, setIsForbidden] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [intentFilter, setIntentFilter] = useState("all");
  const [timeRangeFilter, setTimeRangeFilter] = useState("all");

  // State Drawer Chi tiết & Đánh giá
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);
  const [reviewStatus, setReviewStatus] = useState<"needs_review" | "reviewed">("needs_review");
  const [reviewComment, setReviewComment] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Hàm tải dữ liệu Audit Log từ Backend API
  const loadAuditLogs = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    setIsForbidden(false);

    try {
      const token = getToken();
      const data = await apiClient.getAuditLog(token || undefined);
      setLogs(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Đã xảy ra lỗi khi tải kiểm toán.";
      if (
        msg.includes("403") ||
        msg.toLowerCase().includes("forbidden") ||
        msg.toLowerCase().includes("từ chối")
      ) {
        setIsForbidden(true);
      } else {
        setFetchError(msg);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Gọi API khi component mount
  useEffect(() => {
    loadAuditLogs();
  }, [loadAuditLogs]);

  // Mở Drawer chi tiết
  const handleOpenDrawer = (log: AuditLogItem) => {
    setSelectedLog(log);
    setReviewStatus(
      log.status === "needs_review" || log.status === "reviewed"
        ? log.status
        : "needs_review"
    );
    setReviewComment("");
    setSaveSuccess(false);
    setIsDrawerOpen(true);
  };

  // Đóng Drawer
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => {
      setSelectedLog(null);
      setSaveSuccess(false);
    }, 200);
  };

  // Lưu đánh giá của Compliance qua API PATCH
  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLog || !isCompliance) return;

    setIsSaving(true);
    try {
      const token = getToken();
      const updated = await apiClient.updateAuditLog(
        selectedLog.id,
        {
          status: reviewStatus,
          note: reviewComment.trim() || undefined,
          reviewed_by: user?.fullName || "Phạm Văn Compliance",
        },
        token || undefined
      );

      // Cập nhật state danh sách
      setLogs((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setSelectedLog(updated);
      setSaveSuccess(true);

      setTimeout(() => {
        handleCloseDrawer();
      }, 700);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi khi lưu đánh giá.";
      alert(msg);
    } finally {
      setIsSaving(false);
    }
  };

  // Reset bộ lọc
  const handleResetFilters = () => {
    setSearchQuery("");
    setIntentFilter("all");
    setTimeRangeFilter("all");
  };

  // Lọc danh sách hội thoại
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      // 1. Tìm kiếm theo Khách hàng, ID, hoặc câu hỏi
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matches =
          log.customer_name.toLowerCase().includes(query) ||
          String(log.id).toLowerCase().includes(query) ||
          log.user_message.toLowerCase().includes(query) ||
          (log.customer_id && log.customer_id.toLowerCase().includes(query)) ||
          (INTENT_LABELS[log.intent] &&
            INTENT_LABELS[log.intent].toLowerCase().includes(query));
        if (!matches) return false;
      }

      // 2. Lọc theo Intent
      if (intentFilter !== "all" && log.intent !== intentFilter) {
        return false;
      }

      // 3. Lọc theo Khoảng thời gian
      if (timeRangeFilter !== "all") {
        try {
          const logDate = new Date(log.timestamp);
          const now = new Date();
          const diffDays =
            (now.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24);

          if (timeRangeFilter === "today" && diffDays > 1) return false;
          if (timeRangeFilter === "7days" && diffDays > 7) return false;
          if (timeRangeFilter === "30days" && diffDays > 30) return false;
        } catch {
          // Bỏ qua lỗi parse date
        }
      }

      return true;
    });
  }, [logs, searchQuery, intentFilter, timeRangeFilter]);

  // -------------------------------------------------------------
  // TRƯỜNG HỢP 403: Không có quyền truy cập (Dành cho role không phải Compliance)
  // -------------------------------------------------------------
  if (isForbidden || (!isLoading && !isCompliance)) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4 border border-red-200 shadow-xs">
          <LockKey size={36} weight="fill" />
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 uppercase tracking-wider mb-2">
          Lỗi 403 • Từ chối quyền truy cập (Forbidden)
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
          Không có quyền kiểm tra Hội thoại AI
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed mb-6">
          Trang <strong>Kiểm tra Hội thoại AI (Chat Audit Log)</strong> chỉ dành riêng cho{" "}
          <strong>Cán bộ Tuân thủ (Compliance)</strong> và <strong>Quản trị Hệ thống (System Admin)</strong>.
          Tài khoản Vận hành (Bank Ops) hoặc Khách hàng không được phép truy cập dữ liệu đối thoại kiểm toán này.
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadAuditLogs}
            className="px-4 py-2 rounded-xl border border-neutral-300 text-neutral-700 text-xs font-semibold hover:bg-neutral-100 transition-colors"
          >
            Thử tải lại
          </button>
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#285C4D] text-white text-xs font-semibold hover:bg-[#204A3E] transition-colors shadow-xs"
          >
            <span>Quay lại Dashboard Quản trị</span>
            <CaretRight size={14} weight="bold" />
          </Link>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // GIAO DIỆN CHÍNH (COMPLIANCE / SYSTEM ADMIN)
  // -------------------------------------------------------------
  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/audit-log"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/audit-log"].description}
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Kiểm tra Hội thoại AI (Chat Audit Log)
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Giám sát, thẩm tra tính chính xác và tuân thủ pháp lý của các phản hồi do Trợ lý AI tạo ra.
          </p>
        </div>

        {/* Badge vai trò */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E8F0D9] text-[#285C4D] border border-[#285C4D]/20 shadow-2xs">
            <ShieldCheck size={14} weight="fill" />
            <span>Cán bộ Tuân thủ (Được đánh giá & Review)</span>
          </span>
        </div>
      </div>

      {/* Thông báo lỗi nếu có */}
      {fetchError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Warning size={16} weight="fill" className="text-red-600 shrink-0" />
            <span>{fetchError}</span>
          </div>
          <button
            type="button"
            onClick={loadAuditLogs}
            className="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-900 font-semibold transition-colors"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* 2. Bộ lọc (Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm theo Khách hàng / Câu hỏi */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Khách hàng, Mã ID, Câu hỏi..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all placeholder:text-neutral-400"
            />
          </div>

          {/* Lọc theo Intent */}
          <div className="lg:col-span-4 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Intent:
            </span>
            <select
              value={intentFilter}
              onChange={(e) => setIntentFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả Intent</option>
              <option value="spending_analysis">Phân tích chi tiêu</option>
              <option value="loan_advice">Tư vấn gói vay</option>
              <option value="fraud_inquiry">Cảnh báo gian lận</option>
              <option value="check_balance">Tra cứu số dư</option>
              <option value="savings_goal">Mục tiêu tiết kiệm</option>
              <option value="investment_advice">Tư vấn đầu tư</option>
              <option value="budget_limit">Quản lý ngân sách</option>
              <option value="transfer_query">Tra cứu giao dịch</option>
              <option value="card_lock">Khóa thẻ khẩn cấp</option>
              <option value="promotions">Tra cứu ưu đãi</option>
            </select>
          </div>

          {/* Lọc theo Khoảng thời gian */}
          <div className="lg:col-span-2 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Thời gian:
            </span>
            <select
              value={timeRangeFilter}
              onChange={(e) => setTimeRangeFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả</option>
              <option value="today">Hôm nay</option>
              <option value="7days">7 ngày qua</option>
              <option value="30days">30 ngày qua</option>
            </select>
          </div>

          {/* Nút đặt lại & Làm mới */}
          <div className="lg:col-span-1 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={loadAuditLogs}
              title="Tải lại từ Backend"
              disabled={isLoading}
              className="p-2 rounded-xl text-neutral-600 hover:text-[#285C4D] hover:bg-neutral-100 transition-colors border border-neutral-200 flex items-center justify-center text-xs disabled:opacity-50"
            >
              <ArrowsClockwise
                size={15}
                weight="bold"
                className={isLoading ? "animate-spin text-[#285C4D]" : ""}
              />
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              title="Đặt lại bộ lọc"
              className="p-2 rounded-xl text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors border border-neutral-200 flex items-center justify-center text-xs"
            >
              <X size={15} weight="bold" />
            </button>
          </div>
        </div>

        {/* Tóm tắt số lượng */}
        <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
          <span>
            Tìm thấy <strong className="text-neutral-800 font-semibold">{filteredLogs.length}</strong> phiên hội thoại
          </span>
          {(searchQuery || intentFilter !== "all" || timeRangeFilter !== "all") && (
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-medium border border-emerald-200/50">
              Đang lọc dữ liệu
            </span>
          )}
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu Hội Thoại (Audit Log Table) */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Thời gian
                </th>
                <th scope="col" className="px-4 py-3">
                  Khách hàng
                </th>
                <th scope="col" className="px-4 py-3">
                  Câu hỏi (rút gọn)
                </th>
                <th scope="col" className="px-4 py-3 max-w-[280px]">
                  Câu trả lời AI (rút gọn)
                </th>
                <th scope="col" className="px-4 py-3 hidden md:table-cell">
                  Intent
                </th>
                <th scope="col" className="px-4 py-3">
                  Trạng thái
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-xs text-neutral-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <SpinnerGap size={24} className="animate-spin text-[#285C4D]" />
                      <span>Đang tải nhật ký hội thoại từ máy chủ...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-xs text-neutral-400">
                    Không tìm thấy hội thoại nào phù hợp với bộ lọc hiện tại.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    onClick={() => handleOpenDrawer(log)}
                    className="hover:bg-neutral-50/80 transition-colors cursor-pointer group"
                  >
                    {/* Cột 1: Thời gian */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs text-neutral-500 font-mono">
                      {log.timestamp}
                    </td>

                    {/* Cột 2: Khách hàng */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                          <User size={14} weight="bold" />
                        </div>
                        <div>
                          <p className="font-semibold text-xs text-neutral-900 leading-tight">
                            {log.customer_name}
                          </p>
                          <p className="text-[11px] text-neutral-400 font-mono mt-0.5">
                            {log.customer_id || `ID #${log.id}`}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Cột 3: Câu hỏi (rút gọn) */}
                    <td className="px-4 py-3.5 max-w-[220px]">
                      <p
                        className="text-xs text-neutral-800 line-clamp-2 leading-relaxed"
                        title={log.user_message}
                      >
                        &ldquo;{log.user_message}&rdquo;
                      </p>
                    </td>

                    {/* Cột 4: Câu trả lời AI (rút gọn) */}
                    <td className="px-4 py-3.5 max-w-[280px]">
                      <p
                        className="text-xs text-neutral-500 truncate"
                        title={log.ai_response}
                      >
                        {log.ai_response}
                      </p>
                    </td>

                    {/* Cột 5: Intent */}
                    <td className="px-4 py-3.5 whitespace-nowrap hidden md:table-cell">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200">
                        {INTENT_LABELS[log.intent] || log.intent}
                      </span>
                    </td>

                    {/* Cột 6: Trạng thái */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {log.status === "needs_review" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          <Warning size={12} weight="fill" className="shrink-0" />
                          <span>Cần review</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle size={12} weight="fill" className="shrink-0" />
                          <span>Đã review</span>
                        </span>
                      )}
                    </td>

                    {/* Cột 7: Thao tác */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDrawer(log);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] group-hover:bg-[#DDEBCF] transition-colors cursor-pointer shadow-2xs"
                      >
                        <Eye size={13} weight="bold" />
                        <span>Chi tiết</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. DRAWER CHI TIẾT HỘI THOẠI & ĐÁNH GIÁ (SLIDE-OVER DRAWER) */}
      {isDrawerOpen && selectedLog && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop tối mờ */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={handleCloseDrawer}
          />

          {/* Drawer Panel slide-in từ cạnh phải */}
          <div className="fixed inset-y-0 right-0 max-w-xl w-full bg-white shadow-2xl z-50 flex flex-col border-l border-neutral-200 animate-in slide-in-from-right duration-250 ease-out">
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50/90 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
                  <ChatCircleDots size={20} weight="fill" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                    Chi tiết Hội thoại AI #{selectedLog.id}
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Khách hàng: <strong className="text-neutral-700">{selectedLog.customer_name}</strong> ({selectedLog.customer_id || "CUST-10492"}) • {selectedLog.timestamp}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/60 transition-colors"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* Drawer Body (Scrollable Content) */}
            <form
              onSubmit={handleSaveReview}
              className="flex-1 overflow-y-auto p-5 space-y-4 text-xs"
            >
              {/* 1. Câu hỏi đầy đủ của khách hàng */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">
                  1. Câu hỏi đầy đủ của khách hàng
                </span>
                <div className="p-3.5 rounded-xl bg-[#E8F0D9]/80 border border-[#285C4D]/20 text-neutral-900 leading-relaxed font-medium">
                  &ldquo;{selectedLog.user_message}&rdquo;
                </div>
              </div>

              {/* 2. Intent & Thông tin kỹ thuật */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">
                  2. Phân loại Ý định (Intent) & Model
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="text-neutral-400 block text-[10px]">Intent:</span>
                    <span className="font-semibold text-neutral-800">
                      {INTENT_LABELS[selectedLog.intent] || selectedLog.intent} ({selectedLog.intent})
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="text-neutral-400 block text-[10px]">Trạng thái:</span>
                    <span
                      className={`font-bold ${
                        selectedLog.status === "needs_review"
                          ? "text-amber-700"
                          : "text-emerald-700"
                      }`}
                    >
                      {selectedLog.status === "needs_review" ? "Cần review" : "Đã review"}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-1.5">
                    <Cpu size={14} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-neutral-400 block text-[10px]">Model Version:</span>
                      <span className="font-semibold text-neutral-800 font-mono text-[10px] truncate block">
                        {selectedLog.model_version}
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center gap-1.5">
                    <FileCode size={14} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-neutral-400 block text-[10px]">Prompt Version:</span>
                      <span className="font-semibold text-neutral-800 font-mono text-[10px] truncate block">
                        {selectedLog.prompt_version}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Tool Calls (nếu có) */}
              {selectedLog.tool_calls && (
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">
                    3. Tool Calls (Công cụ ngân hàng được gọi)
                  </span>
                  <div className="p-2.5 rounded-xl bg-neutral-100 border border-neutral-200 font-mono text-[11px] text-emerald-800 font-semibold break-all">
                    {selectedLog.tool_calls}
                  </div>
                </div>
              )}

              {/* 4. Dữ liệu trả về từ Tool / Context */}
              {selectedLog.tool_data && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                      4. Dữ liệu trả về (Returned System Data)
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">JSON Payload</span>
                  </div>
                  <pre className="p-3 rounded-xl bg-neutral-900 text-neutral-200 font-mono text-[11px] overflow-x-auto max-h-40 whitespace-pre-wrap leading-relaxed border border-neutral-800">
                    <code>
                      {typeof selectedLog.tool_data === "string" && selectedLog.tool_data.startsWith("{")
                        ? JSON.stringify(JSON.parse(selectedLog.tool_data), null, 2)
                        : selectedLog.tool_data}
                    </code>
                  </pre>
                </div>
              )}

              {/* 5. Câu trả lời AI đầy đủ */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">
                  5. Câu trả lời của Trợ lý AI (Generated Response)
                </span>
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 leading-relaxed font-medium whitespace-pre-wrap">
                  {selectedLog.ai_response}
                </div>
              </div>

              {/* 6. Nhật ký đánh giá của Compliance */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">
                  6. Nhật ký đánh giá tuân thủ (Compliance Audit Trail)
                </span>
                <div className="p-3 rounded-xl bg-neutral-100/70 border border-neutral-200 max-h-36 overflow-y-auto space-y-1.5 text-[11px]">
                  {selectedLog.notes && selectedLog.notes.length > 0 ? (
                    selectedLog.notes.map((note, index) => (
                      <div key={index} className="text-neutral-700 flex items-start gap-1.5">
                        <span className="text-emerald-700 font-bold shrink-0">•</span>
                        <span>{note}</span>
                      </div>
                    ))
                  ) : (
                    <span className="text-neutral-400 italic">Chưa có ghi chú đánh giá nào.</span>
                  )}
                </div>
              </div>

              {/* 7. Khu vực đánh giá tuân thủ (Chỉ dành cho Compliance) */}
              {isCompliance ? (
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
                  <span className="text-[11px] uppercase font-bold text-[#285C4D] tracking-wider block">
                    Đánh giá & Thẩm định Tuân thủ
                  </span>

                  {/* Nút Đổi trạng thái Review */}
                  <div className="space-y-1">
                    <label className="font-bold text-neutral-700 block text-[11px]">
                      Trạng thái thẩm tra:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setReviewStatus("needs_review")}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                          reviewStatus === "needs_review"
                            ? "bg-amber-100 text-amber-900 border-amber-300 shadow-2xs"
                            : "bg-white text-neutral-600 border-neutral-300 hover:bg-neutral-100"
                        }`}
                      >
                        <Warning size={13} weight="fill" />
                        <span>Đánh dấu cần review</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setReviewStatus("reviewed")}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                          reviewStatus === "reviewed"
                            ? "bg-emerald-100 text-emerald-900 border-emerald-300 shadow-2xs"
                            : "bg-white text-neutral-600 border-neutral-300 hover:bg-neutral-100"
                        }`}
                      >
                        <CheckCircle size={13} weight="fill" />
                        <span>Đánh dấu đã review</span>
                      </button>
                    </div>
                  </div>

                  {/* Ô ghi chú đánh giá */}
                  <div className="space-y-1">
                    <label className="font-bold text-neutral-700 block text-[11px]">
                      Ghi chú đánh giá của Compliance:
                    </label>
                    <textarea
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Nhập nhận xét về độ chính xác số liệu, tuân thủ disclaimer, bảo mật thông tin..."
                      className="w-full p-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:outline-none placeholder:text-neutral-400"
                    />
                  </div>
                </div>
              ) : null}

              {/* Thông báo cập nhật thành công */}
              {saveSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-1.5">
                  <CheckCircle size={16} weight="fill" className="text-emerald-600" />
                  <span>Đã cập nhật đánh giá tuân thủ thành công!</span>
                </div>
              )}

              {/* Drawer Footer */}
              <div className="pt-3 border-t border-neutral-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="px-4 py-2 rounded-lg border border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors"
                >
                  Đóng
                </button>

                {isCompliance && (
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-lg bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSaving ? (
                      <SpinnerGap size={14} className="animate-spin" />
                    ) : (
                      <Check size={14} weight="bold" />
                    )}
                    <span>Lưu đánh giá</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
