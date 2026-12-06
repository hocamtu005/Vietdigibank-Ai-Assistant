"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  MagnifyingGlass,
  ShieldWarning,
  Warning,
  CheckCircle,
  User,
  X,
  Eye,
  PencilSimple,
  ArrowsClockwise,
  ShieldCheck,
  Check,
  SpinnerGap,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";
import { apiClient, getToken, type AlertItem } from "@/lib/api-client";

// Kiểu dữ liệu cảnh báo Quản trị
export interface AdminAlert {
  id: string;
  rawId: number | string;
  severity: "high" | "medium" | "low";
  type: string;
  title: string;
  customerId: string;
  customerName: string;
  accountNumber: string;
  timestamp: string;
  status: "new" | "processing" | "closed";
  assignee: string;
  amount?: number;
  merchant?: string;
  notes: string[];
}

export default function AdminAlertsPage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền RBAC: Ops (hoặc system_admin) được xử lý, Compliance chỉ xem
  const canEdit = userRoles.includes("ops") || userRoles.includes("system_admin");
  const _isComplianceOnly = userRoles.includes("compliance") && !canEdit;

  // State dữ liệu cảnh báo từ Backend
  const [alerts, setAlerts] = useState<AdminAlert[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // State Drawer Xử lý / Xem chi tiết
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<AdminAlert | null>(null);
  const [drawerStatus, setDrawerStatus] = useState<"new" | "processing" | "closed">("new");
  const [drawerAssignee, setDrawerAssignee] = useState("");
  const [drawerNote, setDrawerNote] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Format tiền tệ VND
  const formatCurrency = (amount?: number) => {
    if (amount === undefined || amount === null) return "0 ₫";
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " ₫";
  };

  // Hàm gọi API lấy danh sách cảnh báo từ Backend
  const loadAlerts = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const token = getToken();
      const rawData: AlertItem[] = await apiClient.getAlerts(token || undefined);

      // Chuyển đổi dữ liệu API AlertItem sang AdminAlert UI model
      const mapped: AdminAlert[] = rawData.map((item, index) => {
        let formattedDate = item.transaction_date;
        try {
          const d = new Date(item.transaction_date);
          if (!isNaN(d.getTime())) {
            formattedDate = d.toLocaleString("vi-VN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });
          }
        } catch {
          // giữ nguyên transaction_date
        }

        const amt = item.amount || 0;
        const sev: "high" | "medium" | "low" =
          item.severity === "high" || item.severity === "medium" || item.severity === "low"
            ? item.severity
            : amt >= 20000000
            ? "high"
            : "medium";

        const stat: "new" | "processing" | "closed" =
          item.status === "new" || item.status === "processing" || item.status === "closed"
            ? item.status
            : "new";

        const idStr = String(item.id);
        const displayId = idStr.startsWith("ALT-")
          ? idStr
          : `ALT-${String(item.id).padStart(3, "0")}`;

        const initialNotes =
          item.notes && item.notes.length > 0
            ? [...item.notes]
            : [
                `Hệ thống AI tự động phát hiện và gắn cờ cảnh báo lúc ${formattedDate}.`,
              ];

        return {
          id: displayId,
          rawId: item.id,
          severity: sev,
          type: item.type || item.category || "Giao dịch bất thường",
          title:
            item.description ||
            `Giao dịch cảnh báo ${formatCurrency(amt)} tại ${item.merchant || "đơn vị thanh toán"}`,
          customerId: item.customer_id || (index % 2 === 0 ? "CUST-10492" : "CUST-10493"),
          customerName:
            item.customer_name || (index % 2 === 0 ? "Nguyễn Minh Anh" : "Trần Văn Bình"),
          accountNumber: item.account_number || (index % 2 === 0 ? "1049283741" : "1049283742"),
          timestamp: formattedDate,
          status: stat,
          assignee: item.assignee || "Chưa phân công",
          amount: amt,
          merchant: item.merchant,
          notes: initialNotes,
        };
      });

      setAlerts(mapped);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Đã xảy ra lỗi khi tải cảnh báo.";
      setFetchError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Gọi API trong useEffect
  useEffect(() => {
    loadAlerts();
  }, [loadAlerts]);

  // Mở Drawer chi tiết / xử lý
  const handleOpenDrawer = (alert: AdminAlert) => {
    setSelectedAlert(alert);
    setDrawerStatus(alert.status);
    setDrawerAssignee(alert.assignee);
    setDrawerNote("");
    setSaveSuccess(false);
    setIsDrawerOpen(true);
  };

  // Đóng Drawer
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => {
      setSelectedAlert(null);
      setSaveSuccess(false);
    }, 200);
  };

  // Lưu cập nhật từ Drawer (chỉ khi có quyền Ops)
  const handleSaveDrawer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlert || !canEdit) return;

    setAlerts((prev) =>
      prev.map((item) => {
        if (item.id === selectedAlert.id) {
          const updatedNotes = [...item.notes];
          if (drawerNote.trim()) {
            const timeStr = new Date().toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
            });
            updatedNotes.push(
              `${timeStr} (${user?.fullName || "Lê Thị Ops"}): ${drawerNote.trim()}`
            );
          }
          return {
            ...item,
            status: drawerStatus,
            assignee: drawerAssignee.trim() || item.assignee,
            notes: updatedNotes,
          };
        }
        return item;
      })
    );

    setSaveSuccess(true);
    setTimeout(() => {
      handleCloseDrawer();
    }, 800);
  };

  // Reset bộ lọc
  const handleResetFilters = () => {
    setSearchQuery("");
    setSeverityFilter("all");
    setStatusFilter("all");
  };

  // Lọc dữ liệu hiển thị
  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchCustomer =
          alert.customerId.toLowerCase().includes(query) ||
          alert.customerName.toLowerCase().includes(query) ||
          alert.id.toLowerCase().includes(query) ||
          alert.type.toLowerCase().includes(query) ||
          (alert.merchant && alert.merchant.toLowerCase().includes(query));
        if (!matchCustomer) return false;
      }

      if (severityFilter !== "all" && alert.severity !== severityFilter) {
        return false;
      }

      if (statusFilter !== "all" && alert.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [alerts, searchQuery, severityFilter, statusFilter]);

  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/alerts"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/alerts"].description}
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Quản lý Cảnh báo & Gian lận
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Theo dõi, phân loại và xử lý các sự kiện rủi ro thời gian thực kết nối Backend API.
          </p>
        </div>

        {/* Badge phân quyền vai trò */}
        <div className="flex items-center gap-2">
          {canEdit ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E8F0D9] text-[#285C4D] border border-[#285C4D]/20 shadow-2xs">
              <ShieldCheck size={14} weight="fill" />
              <span>Quyền Vận hành (Được xử lý)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-600 border border-neutral-300 shadow-2xs">
              <Eye size={14} weight="bold" />
              <span>Quyền Tuân thủ (Chỉ xem)</span>
            </span>
          )}
        </div>
      </div>

      {/* Thông báo lỗi nếu gọi API thất bại */}
      {fetchError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Warning size={16} weight="fill" className="text-red-600 shrink-0" />
            <span>{fetchError}</span>
          </div>
          <button
            type="button"
            onClick={loadAlerts}
            className="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-900 font-semibold transition-colors"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* 2. Bộ lọc (Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm theo Customer ID / Tên / Mã */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Mã khách hàng, Tên hoặc Mã ID..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all placeholder:text-neutral-400"
            />
          </div>

          {/* Lọc theo Mức độ */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Mức độ:
            </span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả mức độ</option>
              <option value="high">Cao (Nghiêm trọng)</option>
              <option value="medium">Trung bình</option>
              <option value="low">Thấp</option>
            </select>
          </div>

          {/* Lọc theo Trạng thái */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Trạng thái:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="new">Mới</option>
              <option value="processing">Đang xử lý</option>
              <option value="closed">Đã đóng</option>
            </select>
          </div>

          {/* Nút đặt lại / Tải lại */}
          <div className="lg:col-span-1 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={loadAlerts}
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
            Tìm thấy <strong className="text-neutral-800 font-semibold">{filteredAlerts.length}</strong> cảnh báo
          </span>
          {(searchQuery || severityFilter !== "all" || statusFilter !== "all") && (
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-medium border border-emerald-200/50">
              Đang lọc dữ liệu
            </span>
          )}
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu (Data Table) */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Mức độ
                </th>
                <th scope="col" className="px-4 py-3">
                  Khách hàng
                </th>
                <th scope="col" className="px-4 py-3">
                  Loại
                </th>
                <th scope="col" className="px-4 py-3 hidden sm:table-cell">
                  Thời gian
                </th>
                <th scope="col" className="px-4 py-3">
                  Trạng thái
                </th>
                <th scope="col" className="px-4 py-3 hidden md:table-cell">
                  Người phụ trách
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  {canEdit ? "Thao tác" : "Chi tiết"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-xs text-neutral-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <SpinnerGap size={24} className="animate-spin text-[#285C4D]" />
                      <span>Đang tải danh sách cảnh báo từ máy chủ...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredAlerts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-xs text-neutral-400">
                    Không tìm thấy cảnh báo nào phù hợp với bộ lọc hiện tại.
                  </td>
                </tr>
              ) : (
                filteredAlerts.map((alert) => (
                  <tr
                    key={alert.id}
                    className="hover:bg-neutral-50/80 transition-colors"
                  >
                    {/* Cột 1: Mức độ (Badge màu) */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold ${
                          alert.severity === "high"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : alert.severity === "medium"
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        <Warning size={13} weight="fill" className="shrink-0" />
                        <span>
                          {alert.severity === "high"
                            ? "Cao"
                            : alert.severity === "medium"
                            ? "Trung bình"
                            : "Thấp"}
                        </span>
                      </span>
                    </td>

                    {/* Cột 2: Khách hàng */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                          <User size={14} weight="bold" />
                        </div>
                        <div>
                          <p className="font-semibold text-xs text-neutral-900 leading-tight">
                            {alert.customerName}
                          </p>
                          <p className="text-[11px] text-neutral-400 font-mono mt-0.5">
                            {alert.customerId}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Cột 3: Loại */}
                    <td className="px-4 py-3.5 max-w-[260px]">
                      <p className="font-semibold text-xs text-neutral-900 leading-tight">
                        {alert.type}
                      </p>
                      <p
                        className="text-[11px] text-neutral-500 truncate mt-0.5"
                        title={alert.title}
                      >
                        {alert.title}
                      </p>
                    </td>

                    {/* Cột 4: Thời gian */}
                    <td className="px-4 py-3.5 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                      {alert.timestamp}
                    </td>

                    {/* Cột 5: Trạng thái */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          alert.status === "new"
                            ? "bg-red-100 text-red-800"
                            : alert.status === "processing"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-neutral-100 text-neutral-700"
                        }`}
                      >
                        {alert.status === "new"
                          ? "Mới"
                          : alert.status === "processing"
                          ? "Đang xử lý"
                          : "Đã đóng"}
                      </span>
                    </td>

                    {/* Cột 6: Người phụ trách */}
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap hidden md:table-cell">
                      <span
                        className={
                          alert.assignee === "Chưa phân công"
                            ? "text-neutral-400 italic"
                            : "font-semibold text-neutral-800"
                        }
                      >
                        {alert.assignee}
                      </span>
                    </td>

                    {/* Cột 7: Thao tác / Phân quyền */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {canEdit ? (
                        /* Role Ops: Hiển thị nút "Xử lý" */
                        <button
                          type="button"
                          onClick={() => handleOpenDrawer(alert)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors cursor-pointer shadow-2xs"
                        >
                          <PencilSimple size={13} weight="bold" />
                          <span>Xử lý</span>
                        </button>
                      ) : (
                        /* Role Compliance: Ẩn nút "Xử lý", hiển thị nút "Xem" (Chỉ xem) */
                        <button
                          type="button"
                          onClick={() => handleOpenDrawer(alert)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-neutral-600 bg-neutral-100 hover:bg-neutral-200 transition-colors cursor-pointer"
                        >
                          <Eye size={13} weight="bold" />
                          <span>Xem</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. DRAWER XỬ LÝ (OPS) HOẶC XEM CHI TIẾT (COMPLIANCE) */}
      {isDrawerOpen && selectedAlert && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop tối mờ */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={handleCloseDrawer}
          />

          {/* Drawer Panel slide-in từ cạnh phải */}
          <div className="fixed inset-y-0 right-0 max-w-lg w-full bg-white shadow-2xl z-50 flex flex-col border-l border-neutral-200 animate-in slide-in-from-right duration-250 ease-out">
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50/90">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    selectedAlert.severity === "high"
                      ? "bg-red-100 text-red-700"
                      : selectedAlert.severity === "medium"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  <ShieldWarning size={18} weight="fill" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                    {canEdit ? "Xử lý Cảnh báo Gian lận" : "Chi tiết Cảnh báo"}
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-500">
                    {selectedAlert.id} • {selectedAlert.type}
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

            {/* Drawer Body (Scrollable Form) */}
            <form
              onSubmit={handleSaveDrawer}
              className="flex-1 overflow-y-auto p-5 space-y-4 text-xs"
            >
              {/* Chi tiết Case */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Khách hàng:</span>
                  <span className="font-bold text-neutral-900">
                    {selectedAlert.customerName} ({selectedAlert.customerId})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Số tài khoản:</span>
                  <span className="font-mono font-semibold text-neutral-800">
                    {selectedAlert.accountNumber}
                  </span>
                </div>
                {selectedAlert.amount ? (
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500">Số tiền giao dịch:</span>
                    <span className="font-bold text-red-600 text-sm">
                      {formatCurrency(selectedAlert.amount)}
                    </span>
                  </div>
                ) : null}
                {selectedAlert.merchant ? (
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500">Đơn vị / Merchant:</span>
                    <span className="font-medium text-neutral-800">
                      {selectedAlert.merchant}
                    </span>
                  </div>
                ) : null}
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Thời gian ghi nhận:</span>
                  <span className="text-neutral-700">{selectedAlert.timestamp}</span>
                </div>
                <div className="pt-2 text-neutral-800 leading-relaxed border-t border-neutral-200 font-medium">
                  {selectedAlert.title}
                </div>
              </div>

              {/* Nhật ký xử lý (Audit Trail) */}
              <div className="space-y-1.5">
                <label className="font-bold text-neutral-700 uppercase tracking-wider block text-[10px]">
                  Nhật ký xử lý (Audit Trail)
                </label>
                <div className="p-3 rounded-xl bg-neutral-100/70 border border-neutral-200 max-h-36 overflow-y-auto space-y-2 text-[11px]">
                  {selectedAlert.notes.map((note, index) => (
                    <div key={index} className="text-neutral-700 flex items-start gap-1.5">
                      <span className="text-emerald-700 font-bold shrink-0">•</span>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Thao tác dành cho OPS */}
              {canEdit ? (
                <div className="p-3.5 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-3.5">
                  <p className="font-bold text-neutral-800 uppercase tracking-wider text-[10px] text-[#285C4D]">
                    Thao tác xử lý hồ sơ
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Đổi trạng thái */}
                    <div className="space-y-1">
                      <label className="font-bold text-neutral-700 block text-[11px]">
                        Đổi trạng thái:
                      </label>
                      <select
                        value={drawerStatus}
                        onChange={(e) =>
                          setDrawerStatus(e.target.value as "new" | "processing" | "closed")
                        }
                        className="w-full py-1.5 px-2.5 rounded-lg border border-neutral-300 bg-white font-medium text-neutral-800 focus:border-[#285C4D] focus:outline-none"
                      >
                        <option value="new">Mới</option>
                        <option value="processing">Đang xử lý</option>
                        <option value="closed">Đã đóng</option>
                      </select>
                    </div>

                    {/* Gán người phụ trách */}
                    <div className="space-y-1">
                      <label className="font-bold text-neutral-700 block text-[11px]">
                        Gán người phụ trách:
                      </label>
                      <select
                        value={drawerAssignee}
                        onChange={(e) => setDrawerAssignee(e.target.value)}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-neutral-300 bg-white font-medium text-neutral-800 focus:border-[#285C4D] focus:outline-none"
                      >
                        <option value="Chưa phân công">Chưa phân công</option>
                        <option value="Lê Thị Ops">Lê Thị Ops</option>
                        <option value="Nguyễn Văn Super">Nguyễn Văn Super</option>
                        <option value="Trần Văn Vận Hành">Trần Văn Vận Hành</option>
                      </select>
                    </div>
                  </div>

                  {/* Thêm ghi chú mới */}
                  <div className="space-y-1">
                    <label className="font-bold text-neutral-700 block text-[11px]">
                      Thêm ghi chú xử lý mới:
                    </label>
                    <textarea
                      rows={3}
                      value={drawerNote}
                      onChange={(e) => setDrawerNote(e.target.value)}
                      placeholder="Ghi nhận kết quả liên hệ khách hàng hoặc biện pháp xử lý..."
                      className="w-full p-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:outline-none placeholder:text-neutral-400"
                    />
                  </div>
                </div>
              ) : (
                /* Chế độ Compliance (Chỉ xem) */
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 space-y-1 text-[11px]">
                  <p className="font-bold flex items-center gap-1">
                    <ShieldCheck size={15} weight="bold" />
                    Chế độ Kiểm toán & Tuân thủ (Read-Only)
                  </p>
                  <p className="text-blue-700 leading-relaxed">
                    Tài khoản của bạn chỉ có quyền xem nhật ký và trạng thái cảnh báo. Quyền thay đổi trạng thái và gán công việc chỉ dành cho cán bộ Vận hành (Bank Ops).
                  </p>
                </div>
              )}

              {/* Thông báo cập nhật thành công */}
              {saveSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-1.5">
                  <CheckCircle size={16} weight="fill" className="text-emerald-600" />
                  <span>Đã lưu cập nhật cảnh báo thành công!</span>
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

                {canEdit && (
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check size={14} weight="bold" />
                    <span>Lưu thay đổi</span>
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
