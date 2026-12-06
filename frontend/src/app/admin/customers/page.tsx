"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  MagnifyingGlass,
  ShieldCheck,
  CheckCircle,
  Clock,
  User,
  X,
  Eye,
  LockKey,
  CaretRight,
  ArrowsClockwise,
  Phone,
  Envelope,
  IdentificationCard,
  Buildings,
  ArrowUpRight,
  ArrowDownRight,
  Lock,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";
import { mockAccounts } from "@/mock/accounts";
import { mockTransactions } from "@/mock/transactions";

// Định nghĩa thông tin khách hàng quản trị
export interface CustomerData {
  id: string; // e.g. CUST-10492
  fullName: string;
  phoneRaw: string;
  phoneMasked: string;
  email: string;
  idCardMasked: string;
  status: "ACTIVE" | "LOCKED";
  riskScore: number; // 0 - 100
  riskLevel: "low" | "medium" | "high";
  branch: string;
  createdAt: string;
  mainAccountId: string;
}

// Danh sách khách hàng kết hợp tài khoản và giao dịch thực tế
const MOCK_CUSTOMERS: CustomerData[] = [
  {
    id: "CUST-10492",
    fullName: "Nguyễn Minh Anh",
    phoneRaw: "0912345678",
    phoneMasked: "0912 345 ***",
    email: "minhanh.nguyen@email.com",
    idCardMasked: "0790 **** 5678",
    status: "ACTIVE",
    riskScore: 18,
    riskLevel: "low",
    branch: "Chi nhánh Hồ Chí Minh",
    createdAt: "15/05/2021",
    mainAccountId: "ACC-9988776655",
  },
  {
    id: "CUST-20381",
    fullName: "Trần Văn Bình",
    phoneRaw: "0987654321",
    phoneMasked: "0987 654 ***",
    email: "binh.tran@email.com",
    idCardMasked: "0770 **** 1234",
    status: "ACTIVE",
    riskScore: 42,
    riskLevel: "medium",
    branch: "Chi nhánh Vũng Tàu",
    createdAt: "12/12/2024",
    mainAccountId: "ACC-2954545624",
  },
  {
    id: "CUST-88392",
    fullName: "Vũ Đình Tuấn",
    phoneRaw: "0903889900",
    phoneMasked: "0903 889 ***",
    email: "tuan.vu@email.com",
    idCardMasked: "0010 **** 8899",
    status: "LOCKED",
    riskScore: 89,
    riskLevel: "high",
    branch: "Chi nhánh Hà Nội",
    createdAt: "04/03/2023",
    mainAccountId: "ACC-9574441913",
  },
  {
    id: "CUST-33104",
    fullName: "Phạm Thu Hương",
    phoneRaw: "0934112233",
    phoneMasked: "0934 112 ***",
    email: "huong.pham@email.com",
    idCardMasked: "0480 **** 3344",
    status: "ACTIVE",
    riskScore: 25,
    riskLevel: "low",
    branch: "Chi nhánh Đà Nẵng",
    createdAt: "19/08/2022",
    mainAccountId: "ACC-3004697080",
  },
  {
    id: "CUST-66291",
    fullName: "Lê Hoàng Long",
    phoneRaw: "0977884455",
    phoneMasked: "0977 884 ***",
    email: "long.le@email.com",
    idCardMasked: "0310 **** 9911",
    status: "ACTIVE",
    riskScore: 68,
    riskLevel: "medium",
    branch: "Chi nhánh Hải Phòng",
    createdAt: "10/01/2025",
    mainAccountId: "ACC-3683783683",
  },
  {
    id: "CUST-55102",
    fullName: "Đặng Mai Chi",
    phoneRaw: "0944556677",
    phoneMasked: "0944 556 ***",
    email: "chi.dang@email.com",
    idCardMasked: "0240 **** 6677",
    status: "ACTIVE",
    riskScore: 12,
    riskLevel: "low",
    branch: "Chi nhánh Cần Thơ",
    createdAt: "22/11/2023",
    mainAccountId: "ACC-9988776655",
  },
];

// Biến đếm sinh mã log tuần tự
let globalAuditSeq = 104200;
function getNextAuditLogId(): string {
  globalAuditSeq += 1;
  return `LOG-${globalAuditSeq}`;
}

export default function CustomerListPage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền: CHỈ role ops và compliance (hoặc superadmin) được xem trang này
  const isAllowed = userRoles.some((role) =>
    ["ops", "compliance"].includes(role)
  );

  // State tìm kiếm & bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // State Modal Chi tiết Khách hàng & Toast Logging
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null);
  const [viewLogToast, setViewLogToast] = useState<string | null>(null);

  // Mở modal chi tiết và giả lập ghi audit log
  const handleOpenDetail = (customer: CustomerData) => {
    setSelectedCustomer(customer);

    // Giả lập ghi log truy xuất thông tin khách hàng
    const timestampStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const logId = getNextAuditLogId();
    const toastMsg = `Đã ghi nhận lượt xem hồ sơ #${customer.id} vào Audit Log (${logId} lúc ${timestampStr})`;

    setViewLogToast(toastMsg);

    // Tự động ẩn toast sau 4 giây
    setTimeout(() => {
      setViewLogToast(null);
    }, 4500);
  };

  const handleCloseDetail = () => {
    setSelectedCustomer(null);
  };

  // Lọc danh sách khách hàng
  const filteredCustomers = useMemo(() => {
    return MOCK_CUSTOMERS.filter((customer) => {
      // Tìm kiếm theo tên hoặc SĐT
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matches =
          customer.fullName.toLowerCase().includes(query) ||
          customer.phoneRaw.includes(query) ||
          customer.phoneMasked.includes(query) ||
          customer.id.toLowerCase().includes(query);
        if (!matches) return false;
      }

      // Lọc theo Điểm rủi ro
      if (riskFilter !== "all") {
        if (riskFilter === "low" && customer.riskLevel !== "low") return false;
        if (riskFilter === "medium" && customer.riskLevel !== "medium") return false;
        if (riskFilter === "high" && customer.riskLevel !== "high") return false;
      }

      // Lọc theo Trạng thái
      if (statusFilter !== "all" && customer.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [searchQuery, riskFilter, statusFilter]);

  // Lấy danh sách tài khoản của khách hàng đang chọn
  const customerAccounts = useMemo(() => {
    if (!selectedCustomer) return [];
    // Lấy tài khoản chính và các tài khoản liên kết
    const accounts = mockAccounts.filter(
      (acc) =>
        acc.id === selectedCustomer.mainAccountId ||
        acc.accountName.toUpperCase().includes(selectedCustomer.fullName.toUpperCase())
    );
    return accounts.length > 0 ? accounts : mockAccounts.slice(0, 2);
  }, [selectedCustomer]);

  // Lấy 5 giao dịch gần đây của khách hàng
  const customerRecentTransactions = useMemo(() => {
    if (!selectedCustomer) return [];
    const mainAccId = selectedCustomer.mainAccountId;
    const txns = mockTransactions.filter((t) => t.accountId === mainAccId);
    return txns.length > 0 ? txns.slice(0, 5) : mockTransactions.slice(0, 5);
  }, [selectedCustomer]);

  // -------------------------------------------------------------
  // TRƯỜNG HỢP 403: Không có quyền truy cập
  // -------------------------------------------------------------
  if (!isAllowed) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4 border border-red-200 shadow-xs">
          <LockKey size={36} weight="fill" />
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 uppercase tracking-wider mb-2">
          Lỗi 403 • Từ chối quyền truy cập
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
          Không có quyền truy cập Danh sách Khách hàng
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed mb-6">
          Trang <strong>Danh sách Khách hàng (Customer List)</strong> chỉ dành riêng cho Cán bộ{" "}
          <strong>Vận hành (Bank Ops)</strong> và <strong>Tuân thủ (Compliance)</strong>.
          Tài khoản Quản trị Hệ thống đơn thuần không được phép truy xuất dữ liệu cá nhân khách hàng.
        </p>
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#285C4D] text-white text-xs font-semibold hover:bg-[#204A3E] transition-colors shadow-xs"
        >
          <span>Quay lại Dashboard Quản trị</span>
          <CaretRight size={14} weight="bold" />
        </Link>
      </div>
    );
  }

  // -------------------------------------------------------------
  // GIAO DIỆN CHÍNH (OPS / COMPLIANCE)
  // -------------------------------------------------------------
  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/customers"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/customers"].description}
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Danh sách Khách hàng
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Quản lý thông tin hồ sơ, tài khoản và giám sát điểm rủi ro khách hàng.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E8F0D9] text-[#285C4D] border border-[#285C4D]/20">
            <ShieldCheck size={14} weight="fill" />
            <span>Quyền Tra cứu & Vận hành Khách hàng</span>
          </span>
        </div>
      </div>

      {/* Toast thông báo ghi nhận Audit Log xem chi tiết */}
      {viewLogToast && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 shadow-2xs animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle size={17} weight="fill" className="text-emerald-600 shrink-0" />
            <span>{viewLogToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setViewLogToast(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      )}

      {/* 2. Thanh Tìm Kiếm & Bộ Lọc (Search & Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm theo Tên hoặc Số điện thoại */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Tên khách hàng hoặc Số điện thoại (VD: 0912...)"
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all placeholder:text-neutral-400"
            />
          </div>

          {/* Lọc theo Điểm rủi ro */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Điểm rủi ro:
            </span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả mức độ</option>
              <option value="low">Rủi ro thấp (&lt; 30)</option>
              <option value="medium">Trung bình (30 - 70)</option>
              <option value="high">Rủi ro cao (&gt; 70)</option>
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
              <option value="ACTIVE">Hoạt động</option>
              <option value="LOCKED">Đã khóa</option>
            </select>
          </div>

          {/* Nút đặt lại */}
          <div className="lg:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setRiskFilter("all");
                setStatusFilter("all");
              }}
              title="Đặt lại bộ lọc"
              className="w-full sm:w-auto p-2 rounded-xl text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors border border-neutral-200 flex items-center justify-center gap-1.5 text-xs"
            >
              <ArrowsClockwise size={15} weight="bold" />
              <span className="sm:hidden">Đặt lại</span>
            </button>
          </div>
        </div>

        {/* Tóm tắt số lượng */}
        <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
          <span>
            Tìm thấy <strong className="text-neutral-800 font-semibold">{filteredCustomers.length}</strong> khách hàng
          </span>
          {(searchQuery || riskFilter !== "all" || statusFilter !== "all") && (
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-medium">
              Đang lọc dữ liệu
            </span>
          )}
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu Khách Hàng (Data Table) */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-3 py-2.5">
                  Mã KH
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Họ tên
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Số điện thoại
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Trạng thái
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Điểm rủi ro (Risk Score)
                </th>
                <th scope="col" className="px-3 py-2.5 text-right">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-xs text-neutral-400">
                    Không tìm thấy khách hàng nào phù hợp với từ khóa tìm kiếm.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr
                    key={cust.id}
                    className="hover:bg-neutral-50/80 transition-colors"
                  >
                    {/* Mã KH */}
                    <td className="px-3 py-3 font-mono font-bold text-neutral-900 whitespace-nowrap">
                      {cust.id}
                    </td>

                    {/* Họ tên */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center font-bold text-xs shrink-0">
                          {cust.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-neutral-900 text-xs leading-tight">
                            {cust.fullName}
                          </p>
                          <p className="text-[11px] text-neutral-400 mt-0.5">
                            {cust.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* SĐT che 4 số cuối */}
                    <td className="px-3 py-3 whitespace-nowrap font-mono text-neutral-700">
                      {cust.phoneMasked}
                    </td>

                    {/* Trạng thái */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      {cust.status === "ACTIVE" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle size={12} weight="fill" className="shrink-0" />
                          <span>Hoạt động</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                          <Lock size={12} weight="fill" className="shrink-0" />
                          <span>Đã khóa</span>
                        </span>
                      )}
                    </td>

                    {/* Điểm rủi ro */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            cust.riskLevel === "high"
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : cust.riskLevel === "medium"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {cust.riskScore} / 100
                        </span>

                        <span className="text-[11px] text-neutral-500 font-medium">
                          {cust.riskLevel === "high"
                            ? "Rủi ro cao"
                            : cust.riskLevel === "medium"
                            ? "Trung bình"
                            : "Thấp"}
                        </span>
                      </div>
                    </td>

                    {/* Nút Xem chi tiết */}
                    <td className="px-3 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(cust)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors cursor-pointer shadow-2xs"
                      >
                        <Eye size={13} weight="bold" />
                        <span>Xem chi tiết</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. MODAL XEM CHI TIẾT HỒ SƠ KHÁCH HÀNG (DRAWER / MODAL) */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header Modal */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center font-bold text-sm">
                  {selectedCustomer.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                    Hồ sơ Khách hàng #{selectedCustomer.id}
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    {selectedCustomer.fullName} • {selectedCustomer.branch}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDetail}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/60 transition-colors"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* Body Modal (Cuộn nội dung) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
              {/* 1. Thông tin cơ bản */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                  1. Thông tin định danh cơ bản
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="flex items-center gap-2">
                    <User size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Họ và tên</span>
                      <strong className="text-neutral-900 font-semibold">{selectedCustomer.fullName}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Số điện thoại (đã che)</span>
                      <strong className="text-neutral-900 font-mono font-semibold">{selectedCustomer.phoneMasked}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Envelope size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Email liên hệ</span>
                      <strong className="text-neutral-900 font-semibold">{selectedCustomer.email}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <IdentificationCard size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">CCCD / Định danh</span>
                      <strong className="text-neutral-900 font-mono font-semibold">{selectedCustomer.idCardMasked}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Buildings size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Chi nhánh mở TK</span>
                      <span className="text-neutral-700 font-medium">{selectedCustomer.branch}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={15} className="text-neutral-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Ngày tham gia</span>
                      <span className="text-neutral-700 font-medium">{selectedCustomer.createdAt}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Danh sách tài khoản & Số dư */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                    2. Danh sách tài khoản ngân hàng ({customerAccounts.length})
                  </span>
                  <span className="text-[11px] text-neutral-500">Nguồn: Core Banking</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {customerAccounts.map((acc, index) => (
                    <div
                      key={acc.id || index}
                      className="p-3 rounded-xl bg-white border border-neutral-200 shadow-2xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8F0D9] text-[#285C4D]">
                          {acc.type === "CHECKING"
                            ? "Tài khoản Thanh toán"
                            : acc.type === "SAVINGS"
                            ? "Tiết kiệm"
                            : "Tín dụng"}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-semibold">
                          ● {acc.status}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-neutral-400 block font-mono">
                          Số TK: {acc.accountNumber}
                        </span>
                        <p className="text-sm font-bold text-neutral-900 font-mono mt-0.5">
                          {acc.balance.toLocaleString("vi-VN")} ₫
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Lịch sử giao dịch gần đây (5 giao dịch mới nhất) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                    3. Lịch sử 5 giao dịch gần đây nhất
                  </span>
                  <span className="text-[11px] text-neutral-500">Mã TK: {selectedCustomer.mainAccountId}</span>
                </div>

                <div className="border border-neutral-200 rounded-xl overflow-hidden">
                  <div className="divide-y divide-neutral-100">
                    {customerRecentTransactions.map((txn) => (
                      <div
                        key={txn.id}
                        className="p-2.5 hover:bg-neutral-50 transition-colors flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 flex items-center gap-2">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                              txn.type === "CREDIT"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-neutral-100 text-neutral-700"
                            }`}
                          >
                            {txn.type === "CREDIT" ? (
                              <ArrowDownRight size={14} weight="bold" />
                            ) : (
                              <ArrowUpRight size={14} weight="bold" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-neutral-900 truncate">
                              {txn.description}
                            </p>
                            <p className="text-[10px] text-neutral-400">
                              {txn.transactionDate ? new Date(txn.transactionDate).toLocaleString("vi-VN") : "Gần đây"} • {txn.category}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p
                            className={`font-bold font-mono text-xs ${
                              txn.type === "CREDIT" ? "text-emerald-700" : "text-neutral-900"
                            }`}
                          >
                            {txn.type === "CREDIT" ? "+" : "-"}
                            {txn.amount.toLocaleString("vi-VN")} ₫
                          </p>
                          <span className="text-[10px] text-neutral-400 font-mono">
                            {txn.referenceNo}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Thông báo ghi nhận Audit Log bảo mật */}
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 space-y-1 text-[11px]">
                <p className="font-bold flex items-center gap-1.5 text-blue-800">
                  <ShieldCheck size={15} weight="fill" />
                  Quy định Bảo mật Thông tin Khách hàng (Data Privacy)
                </p>
                <p className="text-blue-700 leading-relaxed">
                  Lượt xem này đã được lưu vào hệ thống Audit Log bởi cán bộ{" "}
                  <strong>{user?.fullName || "Chuyên viên"}</strong> với vai trò{" "}
                  <strong>{userRoles[0]?.toUpperCase()}</strong>. Nghiêm cấm sao chép hoặc phát tán thông tin ra ngoài hệ thống ngân hàng.
                </p>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={handleCloseDetail}
                className="px-4 py-1.5 rounded-xl bg-[#285C4D] text-white font-semibold hover:bg-[#204A3E] transition-colors text-xs"
              >
                Đóng hồ sơ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
