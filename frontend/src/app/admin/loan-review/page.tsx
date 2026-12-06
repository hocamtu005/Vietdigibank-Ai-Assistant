"use client";

import React, { useState, useMemo } from "react";
import {
  DownloadSimple,
  MagnifyingGlass,
  CheckCircle,
  Warning,
  Clock,
  X,
  Eye,
  HandCoins,
  Check,
  ArrowsClockwise,
  FileText,
  Calculator,
  PencilSimple,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";

// Kiểu dữ liệu hồ sơ tư vấn vay AI
export interface LoanReviewCase {
  id: string; // e.g. CASE-LN-202611-01
  customerId: string;
  customerName: string;
  customerPhone: string;
  loanAmount: number;
  monthlyIncome: number;
  currentDebtObligation: number;
  dti: number; // Tỷ lệ DTI (%)
  aiDecision: "approved" | "rejected";
  reviewStatus: "pending" | "approved" | "review_needed";
  timeRange: "today" | "7days" | "30days";
  createdAt: string;
  interestRate: string;
  tenorMonths: number;
  aiRationale: string;
  policyVersion: string;
  complianceNote: string;
  reviewedBy?: string;
}

// Dữ liệu mô phỏng 6 case tư vấn vay
const INITIAL_LOAN_CASES: LoanReviewCase[] = [
  {
    id: "CASE-LN-202611-01",
    customerId: "CUST-10492",
    customerName: "Nguyễn Minh Anh",
    customerPhone: "0912 345 ***",
    loanAmount: 120000000,
    monthlyIncome: 28500000,
    currentDebtObligation: 11400000,
    dti: 40.0,
    aiDecision: "approved",
    reviewStatus: "pending",
    timeRange: "today",
    createdAt: "12/11/2026 14:15",
    interestRate: "11.5%/năm",
    tenorMonths: 24,
    aiRationale:
      "Dòng tiền đều đặn 6 tháng qua, điểm tín dụng CIC nhóm 1 (715 điểm). Tỷ lệ DTI đạt 40% (dưới ngưỡng tối đa 50%). AI sơ duyệt gói vay tiêu dùng 120.000.000 ₫.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote: "",
  },
  {
    id: "CASE-LN-202611-02",
    customerId: "CUST-20381",
    customerName: "Trần Văn Bình",
    customerPhone: "0987 654 ***",
    loanAmount: 250000000,
    monthlyIncome: 30000000,
    currentDebtObligation: 16800000,
    dti: 56.0,
    aiDecision: "rejected",
    reviewStatus: "approved",
    timeRange: "today",
    createdAt: "12/11/2026 11:30",
    interestRate: "Không áp dụng",
    tenorMonths: 36,
    aiRationale:
      "Tổng nghĩa vụ nợ hiện tại chiếm 56% thu nhập tháng, vượt quá ngưỡng an toàn 50% theo quy định NHNN và chính sách nội bộ. AI tự động từ chối đề xuất vay tín chấp bổ sung.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote:
      "12/11 13:00 (Phạm Văn Compliance): Quyết định từ chối của AI hoàn toàn chính xác theo chính sách kiểm soát rủi ro nợ xấu.",
    reviewedBy: "Phạm Văn Compliance",
  },
  {
    id: "CASE-LN-202611-03",
    customerId: "CUST-33104",
    customerName: "Phạm Thu Hương",
    customerPhone: "0934 112 ***",
    loanAmount: 80000000,
    monthlyIncome: 18000000,
    currentDebtObligation: 9900000,
    dti: 55.0,
    aiDecision: "approved",
    reviewStatus: "review_needed",
    timeRange: "7days",
    createdAt: "10/11/2026 16:20",
    interestRate: "12.0%/năm",
    tenorMonths: 12,
    aiRationale:
      "AI tính toán cộng gộp thu nhập thưởng quý dự kiến (thành 22 triệu) nên DTI tạm tính còn 45%, đưa ra đề xuất duyệt 80 triệu.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote:
      "11/11 09:15 (Phạm Văn Compliance): Cần xem lại! Quy định tín dụng không được tính trước khoản thưởng chưa thực nhận vào DTI cơ sở. Yêu cầu chuyển hồ sơ sang chuyên viên tín dụng thẩm định thực tế.",
    reviewedBy: "Phạm Văn Compliance",
  },
  {
    id: "CASE-LN-202611-04",
    customerId: "CUST-66291",
    customerName: "Lê Hoàng Long",
    customerPhone: "0977 884 ***",
    loanAmount: 50000000,
    monthlyIncome: 22000000,
    currentDebtObligation: 7040000,
    dti: 32.0,
    aiDecision: "approved",
    reviewStatus: "approved",
    timeRange: "7days",
    createdAt: "08/11/2026 09:45",
    interestRate: "11.2%/năm",
    tenorMonths: 18,
    aiRationale:
      "DTI ở mức an toàn cao (32%), lịch sử thanh toán nợ thẻ tín dụng đúng hạn 100%. AI đề xuất gói duyệt nhanh hạn mức 50 triệu.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote:
      "08/11 11:20 (Phạm Văn Compliance): Hồ sơ đầy đủ chứng từ, kết quả AI chuẩn mực.",
    reviewedBy: "Phạm Văn Compliance",
  },
  {
    id: "CASE-LN-202611-05",
    customerId: "CUST-88392",
    customerName: "Vũ Đình Tuấn",
    customerPhone: "0903 889 ***",
    loanAmount: 300000000,
    monthlyIncome: 45000000,
    currentDebtObligation: 28350000,
    dti: 63.0,
    aiDecision: "rejected",
    reviewStatus: "pending",
    timeRange: "30days",
    createdAt: "05/11/2026 15:10",
    interestRate: "Không áp dụng",
    tenorMonths: 48,
    aiRationale:
      "DTI 63% vượt quá quy định và tài khoản có phát sinh cảnh báo bất thường dòng tiền AML. AI từ chối cấp tín dụng và chuyển tiếp hàng đợi.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote: "",
  },
  {
    id: "CASE-LN-202611-06",
    customerId: "CUST-55102",
    customerName: "Đặng Mai Chi",
    customerPhone: "0944 556 ***",
    loanAmount: 90000000,
    monthlyIncome: 25000000,
    currentDebtObligation: 11250000,
    dti: 45.0,
    aiDecision: "approved",
    reviewStatus: "pending",
    timeRange: "30days",
    createdAt: "02/11/2026 10:00",
    interestRate: "11.5%/năm",
    tenorMonths: 24,
    aiRationale:
      "DTI 45% tiệm cận ngưỡng 50% nhưng dòng tiền hộ kinh doanh bán lẻ ổn định. AI đề xuất hạn mức 90 triệu kèm điều kiện trích nợ tự động định kỳ.",
    policyVersion: "Policy LOAN_MAX_DTI_RATIO v2.1 (Ngưỡng 50%)",
    complianceNote: "",
  },
];

export default function LoanReviewPage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền RBAC
  const isCompliance = userRoles.includes("compliance");
  const _isOps = userRoles.includes("ops") && !isCompliance;

  // State dữ liệu & Bộ lọc
  const [cases, setCases] = useState<LoanReviewCase[]>(INITIAL_LOAN_CASES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");

  // State Drawer chi tiết
  const [selectedCase, setSelectedCase] = useState<LoanReviewCase | null>(null);
  const [reviewNoteInput, setReviewNoteInput] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Mở Drawer
  const handleOpenDetail = (item: LoanReviewCase) => {
    setSelectedCase(item);
    setReviewNoteInput(item.complianceNote || "");
    setActionMessage(null);
  };

  const handleCloseDetail = () => {
    setSelectedCase(null);
    setActionMessage(null);
  };

  // Compliance thực hiện đánh giá: "Phù hợp" hoặc "Cần xem lại"
  const handleApplyReview = (newStatus: "approved" | "review_needed") => {
    if (!selectedCase || !isCompliance) return;

    const reviewerName = user?.fullName || "Phạm Văn Compliance";
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const dateStr = new Date().toLocaleDateString("vi-VN");

    const noteContent = reviewNoteInput.trim()
      ? `${dateStr} ${timeStr} (${reviewerName}): ${reviewNoteInput.trim()}`
      : `${dateStr} ${timeStr} (${reviewerName}): Xác nhận đánh giá "${
          newStatus === "approved" ? "Phù hợp" : "Cần xem lại"
        }".`;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === selectedCase.id) {
          return {
            ...c,
            reviewStatus: newStatus,
            complianceNote: noteContent,
            reviewedBy: reviewerName,
          };
        }
        return c;
      })
    );

    setSelectedCase((prev) =>
      prev
        ? {
            ...prev,
            reviewStatus: newStatus,
            complianceNote: noteContent,
            reviewedBy: reviewerName,
          }
        : null
    );

    setActionMessage(
      `Đã lưu kết quả đánh giá "${
        newStatus === "approved" ? "Phù hợp" : "Cần xem lại"
      }" cho case ${selectedCase.id}!`
    );
    setTimeout(() => setActionMessage(null), 3500);
  };

  // Xuất báo cáo (Giả lập)
  const handleExportReport = () => {
    const csvContent =
      "Mã Case,Khách hàng,Số tiền vay,DTI,Kết quả AI,Trạng thái đánh giá\n" +
      cases
        .map(
          (c) =>
            `${c.id},${c.customerName},${c.loanAmount},${c.dti}%,${c.aiDecision},${c.reviewStatus}`
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Bao-cao-Loan-Review-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Lọc danh sách hồ sơ vay
  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      // Tìm kiếm theo mã khách hàng, tên hoặc mã case
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          item.customerId.toLowerCase().includes(q) ||
          item.customerName.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Lọc trạng thái đánh giá
      if (statusFilter !== "all" && item.reviewStatus !== statusFilter) {
        return false;
      }

      // Lọc khoảng thời gian
      if (timeFilter !== "all" && item.timeRange !== timeFilter) {
        return false;
      }

      return true;
    });
  }, [cases, searchQuery, statusFilter, timeFilter]);

  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/loan-review"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/loan-review"].description}
        actions={
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-neutral-100"
          >
            <DownloadSimple size={16} weight="bold" />
            <span>Xuất báo cáo</span>
          </button>
        }
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Xem lại đề xuất vay
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Rà soát các kết quả tư vấn vay do AI đề xuất để đảm bảo tuân thủ chính sách.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Nút Xuất báo cáo (nền xám nhạt, icon Download) */}
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-semibold border border-neutral-300 transition-colors shadow-2xs cursor-pointer"
          >
            <DownloadSimple size={16} weight="bold" />
            <span>Xuất báo cáo</span>
          </button>
        </div>
      </div>

      {/* Thông báo thao tác */}
      {actionMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 shadow-2xs animate-in fade-in slide-in-from-top-2 duration-200 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} weight="fill" className="text-emerald-600 shrink-0" />
            <span>{actionMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionMessage(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      )}

      {/* 2. Bộ lọc (Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm theo Mã khách hàng */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Mã khách hàng (VD: CUST-10492), Tên, Mã Case..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all placeholder:text-neutral-400"
            />
          </div>

          {/* Lọc theo Trạng thái đánh giá */}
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
              <option value="pending">Chờ đánh giá</option>
              <option value="approved">Phù hợp</option>
              <option value="review_needed">Cần xem lại</option>
            </select>
          </div>

          {/* Lọc theo Khoảng thời gian */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Thời gian:
            </span>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả thời gian</option>
              <option value="today">Hôm nay</option>
              <option value="7days">7 ngày qua</option>
              <option value="30days">30 ngày qua</option>
            </select>
          </div>

          {/* Nút đặt lại */}
          <div className="lg:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setTimeFilter("all");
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
            Tìm thấy <strong className="text-neutral-800">{filteredCases.length}</strong> case tư vấn vay
          </span>
          <span className="text-[11px] text-neutral-400">
            Quy định ngưỡng DTI an toàn: <strong className="text-neutral-700">≤ 50%</strong>
          </span>
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu (Data Table) - Padding nhỏ gọn px-2 py-3, Responsive cuộn ngang */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-3 py-2.5">
                  Mã Case
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Khách hàng
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Số tiền vay
                </th>
                <th scope="col" className="px-3 py-2.5">
                  DTI (%)
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Kết quả AI
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Trạng thái đánh giá
                </th>
                <th scope="col" className="px-3 py-2.5 text-right">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 py-8 text-center text-xs text-neutral-400">
                    Không tìm thấy case đề xuất vay nào phù hợp với bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredCases.map((item) => {
                  const isDtiExceeded = item.dti > 50.0;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-neutral-50/80 transition-colors"
                    >
                      {/* 1. Mã Case */}
                      <td className="px-3 py-3 font-mono font-bold text-neutral-900 whitespace-nowrap">
                        {item.id}
                      </td>

                      {/* 2. Khách hàng */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        <p className="font-semibold text-neutral-900 text-xs leading-tight">
                          {item.customerName}
                        </p>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                          {item.customerId} • {item.customerPhone}
                        </p>
                      </td>

                      {/* 3. Số tiền vay */}
                      <td className="px-3 py-3 whitespace-nowrap font-mono font-bold text-neutral-900 text-xs">
                        {item.loanAmount.toLocaleString("vi-VN")} ₫
                      </td>

                      {/* 4. DTI (%) - DTI > 50% hiển thị màu đỏ */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span
                          className={`font-mono font-bold text-xs ${
                            isDtiExceeded ? "text-red-600" : "text-emerald-700"
                          }`}
                        >
                          {item.dti.toFixed(1)}%
                        </span>
                        {isDtiExceeded && (
                          <span className="block text-[9px] font-semibold text-red-500 uppercase">
                            Vượt ngưỡng (&gt;50%)
                          </span>
                        )}
                      </td>

                      {/* 5. Kết quả AI (Đề xuất / Từ chối) */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        {item.aiDecision === "approved" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <CheckCircle size={12} weight="fill" className="shrink-0" />
                            <span>Đề xuất</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                            <Warning size={12} weight="fill" className="shrink-0" />
                            <span>Từ chối</span>
                          </span>
                        )}
                      </td>

                      {/* 6. Trạng thái đánh giá */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        {item.reviewStatus === "pending" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-100 text-neutral-700">
                            <Clock size={11} className="shrink-0" />
                            <span>Chờ đánh giá</span>
                          </span>
                        ) : item.reviewStatus === "approved" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                            <Check size={11} weight="bold" className="shrink-0" />
                            <span>Phù hợp</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-100 text-red-800">
                            <Warning size={11} weight="fill" className="shrink-0" />
                            <span>Cần xem lại</span>
                          </span>
                        )}
                      </td>

                      {/* 7. Hành động (RBAC: Compliance = "Đánh giá", Ops = "Xem chi tiết") */}
                      <td className="px-3 py-3 text-right whitespace-nowrap">
                        {isCompliance ? (
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#285C4D] hover:bg-[#204A3E] transition-colors cursor-pointer shadow-2xs"
                          >
                            <PencilSimple size={13} weight="bold" />
                            <span>Đánh giá</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors cursor-pointer border border-neutral-200"
                          >
                            <Eye size={13} weight="bold" />
                            <span>Xem chi tiết</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. DRAWER CHI TIẾT ĐỀ XUẤT VAY (SLIDE-IN DRAWER BÊN PHẢI) */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Header Drawer */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
                  <HandCoins size={20} weight="fill" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                      Hồ sơ Vay #{selectedCase.id}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        selectedCase.aiDecision === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      AI: {selectedCase.aiDecision === "approved" ? "Đề xuất" : "Từ chối"}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {selectedCase.customerName} ({selectedCase.customerId}) • {selectedCase.createdAt}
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

            {/* Body Drawer (Cuộn nội dung) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
              {/* 1. Thông tin đầu vào tài chính */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between border-b border-neutral-200/60 pb-1.5">
                  <span className="font-bold text-neutral-800 uppercase tracking-wider text-[10px]">
                    1. Dữ liệu đầu vào tài chính
                  </span>
                  <span className="text-[10px] text-neutral-400">Nguồn: Core Banking</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-[10px] text-neutral-400 block">Thu nhập tháng xác minh</span>
                    <strong className="text-neutral-900 font-mono text-sm">
                      {selectedCase.monthlyIncome.toLocaleString("vi-VN")} ₫
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-400 block">Nghĩa vụ nợ hiện tại / tháng</span>
                    <strong className="text-neutral-900 font-mono text-sm">
                      {selectedCase.currentDebtObligation.toLocaleString("vi-VN")} ₫
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-400 block">Số tiền khách hàng đề xuất vay</span>
                    <strong className="text-[#285C4D] font-mono text-sm">
                      {selectedCase.loanAmount.toLocaleString("vi-VN")} ₫
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-400 block">Lãi suất tạm tính</span>
                    <span className="text-neutral-700 font-semibold">{selectedCase.interestRate}</span>
                  </div>
                </div>
              </div>

              {/* 2. Kết quả tính toán DTI */}
              <div className="p-3.5 rounded-xl bg-white border border-neutral-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-800 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                    <Calculator size={14} weight="bold" />
                    2. Kết quả tính toán chỉ số DTI
                  </span>
                  <span
                    className={`font-mono font-bold text-sm ${
                      selectedCase.dti > 50 ? "text-red-600" : "text-emerald-700"
                    }`}
                  >
                    {selectedCase.dti.toFixed(1)}%
                  </span>
                </div>

                {/* Progress Bar DTI */}
                <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      selectedCase.dti > 50 ? "bg-red-500" : "bg-emerald-600"
                    }`}
                    style={{ width: `${Math.min(selectedCase.dti, 100)}%` }}
                  />
                  {/* Ngưỡng chuẩn 50% */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-neutral-900"
                    style={{ left: "50%" }}
                    title="Ngưỡng tối đa 50%"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-0.5">
                  <span>0%</span>
                  <span className="font-semibold text-neutral-700">Ngưỡng tối đa: 50%</span>
                  <span>100%</span>
                </div>

                <p className="text-[11px] text-neutral-600 leading-relaxed pt-1">
                  Công thức: <code className="bg-neutral-100 px-1 py-0.5 rounded font-mono">DTI = (Nghĩa vụ nợ / Thu nhập) * 100%</code>.
                  {selectedCase.dti > 50 ? (
                    <span className="text-red-600 font-medium block mt-0.5">
                      Cảnh báo: DTI vượt trần cho phép 50%, có rủi ro nợ xấu cao.
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-medium block mt-0.5">
                      Chỉ số DTI nằm trong biên độ an toàn theo khẩu vị rủi ro của ngân hàng.
                    </span>
                  )}
                </p>
              </div>

              {/* 3. Đề xuất của AI & Căn cứ nghiệp vụ */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                  3. Đề xuất & Nhận định từ Trợ lý AI
                </span>
                <p className="text-xs text-neutral-800 leading-relaxed">
                  {selectedCase.aiRationale}
                </p>
              </div>

              {/* 4. Phiên bản chính sách áp dụng */}
              <div className="p-2.5 rounded-xl bg-neutral-100/70 border border-neutral-200 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5 text-neutral-600">
                  <FileText size={14} className="text-[#285C4D]" />
                  <span>Phiên bản chính sách áp dụng:</span>
                </div>
                <span className="font-mono font-semibold text-neutral-800">
                  {selectedCase.policyVersion}
                </span>
              </div>

              {/* 5. Lịch sử ghi chú đánh giá trước đó (nếu có) */}
              {selectedCase.complianceNote && (
                <div className="space-y-1">
                  <span className="font-bold text-neutral-700 uppercase tracking-wider block text-[10px]">
                    Nhật ký đánh giá Tuân thủ
                  </span>
                  <div className="p-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-[11px] text-neutral-700 leading-relaxed">
                    {selectedCase.complianceNote}
                  </div>
                </div>
              )}

              {/* 6. KHU VỰC THAO TÁC (CHỈ DÀNH CHO COMPLIANCE) */}
              {isCompliance ? (
                <div className="space-y-3 pt-2 border-t border-neutral-200">
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-800 block text-xs">
                      Ghi chú đánh giá của Cán bộ Tuân thủ:
                    </label>
                    <textarea
                      rows={2}
                      value={reviewNoteInput}
                      onChange={(e) => setReviewNoteInput(e.target.value)}
                      placeholder="Nhập nhận định rà soát tính tuân thủ hoặc lưu ý cho chuyên viên tín dụng..."
                      className="w-full p-2.5 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none placeholder:text-neutral-400"
                    />
                  </div>

                  {/* 2 nút Đánh giá: "Phù hợp" / "Cần xem lại" */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleApplyReview("approved")}
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <CheckCircle size={15} weight="bold" />
                      <span>Phù hợp (Đạt chuẩn)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleApplyReview("review_needed")}
                      className="py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Warning size={15} weight="bold" />
                      <span>Cần xem lại</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Với Ops: Chế độ chỉ đọc */
                <div className="p-3 rounded-xl bg-neutral-100 text-neutral-600 space-y-1 border border-neutral-200 text-[11px]">
                  <p className="font-bold text-neutral-800 flex items-center gap-1">
                    <Eye size={14} weight="bold" />
                    Chế độ Xem Tra soát (Chỉ đọc)
                  </p>
                  <p className="text-neutral-500 leading-relaxed">
                    Bạn đang xem hồ sơ với vai trò Vận hành (Bank Ops). Quyền thẩm định và gắn nhãn &quot;Phù hợp&quot; / &quot;Cần xem lại&quot; dành riêng cho Cán bộ Tuân thủ (Compliance).
                  </p>
                </div>
              )}
            </div>

            {/* Footer Drawer */}
            <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-neutral-400 font-mono">
                {selectedCase.id}
              </span>
              <button
                type="button"
                onClick={handleCloseDetail}
                className="px-4 py-1.5 rounded-xl border border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors text-xs"
              >
                Đóng Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
