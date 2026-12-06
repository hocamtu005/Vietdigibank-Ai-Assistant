"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Headset,
  MagnifyingGlass,
  ShieldWarning,
  CheckCircle,
  X,
  Eye,
  LockKey,
  CaretRight,
  ArrowsClockwise,
  UserPlus,
  PaperPlaneTilt,
  Check,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";

// Kiểu dữ liệu Ticket Hàng đợi Chuyển giao AI -> Nhân viên
export type HandoffReason = "fraud_related" | "ai_uncertain" | "customer_requested";
export type HandoffStatus = "new" | "processing" | "contacted" | "closed";
export type HandoffPriority = "urgent" | "high" | "medium" | "low";

export interface ChatSnippet {
  sender: "user" | "ai";
  text: string;
  time: string;
}

export interface HandoffTicket {
  id: string; // e.g. HND-8091
  customerId: string;
  customerName: string;
  customerPhone: string;
  reason: HandoffReason;
  reasonLabel: string;
  priority: HandoffPriority;
  priorityLabel: string;
  status: HandoffStatus;
  statusLabel: string;
  createdAt: string;
  assignee: string;
  contextSummary: string;
  maskedChatSnippet: ChatSnippet[];
  internalNotes: string[];
}

// Dữ liệu mô phỏng hàng đợi Handoff
const INITIAL_HANDOFF_TICKETS: HandoffTicket[] = [
  {
    id: "HND-8091",
    customerId: "CUST-88392",
    customerName: "Vũ Đình Tuấn",
    customerPhone: "0903 889 ***",
    reason: "fraud_related",
    reasonLabel: "Nghi vấn gian lận khẩn cấp",
    priority: "urgent",
    priorityLabel: "Khẩn cấp",
    status: "new",
    statusLabel: "Mới",
    createdAt: "12/11/2026 15:40",
    assignee: "Chưa phân công",
    contextSummary:
      "Khách hàng báo cáo tài khoản phát sinh nhiều giao dịch rút tiền bất thường lúc 02:00 sáng. Yêu cầu khóa khẩn cấp.",
    maskedChatSnippet: [
      {
        sender: "user",
        text: "Alo ngân hàng ơi, tài khoản thẻ của tôi vừa bị trừ liên tiếp 49.500.000 ₫ lúc nửa đêm, tôi không hề thực hiện!",
        time: "15:38",
      },
      {
        sender: "ai",
        text: "Dạ em đã ghi nhận thông tin khẩn cấp từ anh Tuấn. Hệ thống vừa kích hoạt tạm khóa thẻ VISA đuôi **** 8823 để bảo vệ tài khoản cho anh. Em đang kết nối trực tiếp yêu cầu này tới Cán bộ Vận hành ngân hàng để hỗ trợ anh ngay lập tức.",
        time: "15:39",
      },
      {
        sender: "user",
        text: "Gọi lại cho tôi gấp nhé, số điện thoại đăng ký là 0903 889 ***.",
        time: "15:40",
      },
    ],
    internalNotes: [
      "15:40 (AI System): Tự động phát hiện lý do fraud_related. Đã đẩy lên hàng đợi ưu tiên khẩn cấp.",
    ],
  },
  {
    id: "HND-8088",
    customerId: "CUST-10492",
    customerName: "Nguyễn Minh Anh",
    customerPhone: "0912 345 ***",
    reason: "fraud_related",
    reasonLabel: "Gian lận thẻ POS nước ngoài",
    priority: "high",
    priorityLabel: "Cao",
    status: "processing",
    statusLabel: "Đang xử lý",
    createdAt: "12/11/2026 14:48",
    assignee: "Lê Thị Ops",
    contextSummary:
      "Giao dịch 18.500.000 ₫ tại London POS. Khách hàng phản hồi đang ở TP.HCM và không thực hiện quẹt thẻ.",
    maskedChatSnippet: [
      {
        sender: "ai",
        text: "Cảnh báo bảo mật: Thẻ của bạn vừa phát sinh giao dịch 18.500.000 ₫ tại POS London, United Kingdom. Bạn có thực hiện giao dịch này không?",
        time: "14:46",
      },
      {
        sender: "user",
        text: "Không hề! Tôi đang ở văn phòng tại Quận 1, TP.HCM. Thẻ của tôi vẫn trong ví, hãy chặn ngay!",
        time: "14:47",
      },
      {
        sender: "ai",
        text: "Đã tạm dừng giao dịch quốc tế cho thẻ **** 4521. Yêu cầu của bạn đang được chuyển đến chuyên viên vận hành Lê Thị Ops để lập biên bản tra soát.",
        time: "14:48",
      },
    ],
    internalNotes: [
      "14:50 (Lê Thị Ops): Đã nhận xử lý ticket. Đang liên hệ bộ phận Trung tâm Thẻ quốc tế để hủy lệnh giao dịch chờ bù trừ.",
    ],
  },
  {
    id: "HND-8085",
    customerId: "CUST-20381",
    customerName: "Trần Văn Bình",
    customerPhone: "0987 654 ***",
    reason: "customer_requested",
    reasonLabel: "Khách yêu cầu gặp nhân viên",
    priority: "medium",
    priorityLabel: "Trung bình",
    status: "new",
    statusLabel: "Mới",
    createdAt: "12/11/2026 13:15",
    assignee: "Chưa phân công",
    contextSummary:
      "Khách hàng muốn vay thế chấp sổ đỏ 2 tỷ để mua nhà đất, cần chuyên viên tín dụng thẩm định và tư vấn hồ sơ pháp lý.",
    maskedChatSnippet: [
      {
        sender: "user",
        text: "Gói vay thế chấp mua nhà đất của ngân hàng cần những giấy tờ gì? Tôi muốn vay 2 tỷ, tài sản là nhà ở Vũng Tàu.",
        time: "13:12",
      },
      {
        sender: "ai",
        text: "Với khoản vay thế chấp bất động sản 2 tỷ đồng, ngân hàng cần thẩm định thực địa tài sản và hồ sơ thu nhập chi tiết. Em có thể kết nối anh với Chuyên viên Quản lý Khách hàng cá nhân để hẹn lịch tư vấn trực tiếp được không ạ?",
        time: "13:14",
      },
      {
        sender: "user",
        text: "Được, cho nhân viên gọi lại cho tôi vào buổi chiều nay nhé.",
        time: "13:15",
      },
    ],
    internalNotes: [],
  },
  {
    id: "HND-8079",
    customerId: "CUST-33104",
    customerName: "Phạm Thu Hương",
    customerPhone: "0934 112 ***",
    reason: "ai_uncertain",
    reasonLabel: "AI không chắc chắn (< 65%)",
    priority: "medium",
    priorityLabel: "Trung bình",
    status: "contacted",
    statusLabel: "Đã liên hệ",
    createdAt: "12/11/2026 10:20",
    assignee: "Lê Thị Ops",
    contextSummary:
      "Khách hàng hỏi về thủ tục chuyển nhượng quyền thừa kế sổ tiết kiệm điện tử khi chủ tài khoản mất liên lạc.",
    maskedChatSnippet: [
      {
        sender: "user",
        text: "Trường hợp người nhà đứng tên sổ tiết kiệm online không may mất liên lạc thì làm sao để tất toán và trích xuất di chúc thừa kế?",
        time: "10:18",
      },
      {
        sender: "ai",
        text: "Vấn đề thừa kế tài sản số liên quan đến quy trình pháp lý chuyên sâu. Để đảm bảo tính chính xác tuyệt đối, em xin phép chuyển tiếp yêu cầu đến Cán bộ Vận hành để hướng dẫn hồ sơ công chứng theo quy định nhà nước.",
        time: "10:20",
      },
    ],
    internalNotes: [
      "11:00 (Lê Thị Ops): Đã gọi điện hướng dẫn khách mang giấy tờ tùy thân và văn bản thừa kế ra chi nhánh Đà Nẵng.",
    ],
  },
  {
    id: "HND-8072",
    customerId: "CUST-66291",
    customerName: "Lê Hoàng Long",
    customerPhone: "0977 884 ***",
    reason: "customer_requested",
    reasonLabel: "Khách yêu cầu hỗ trợ",
    priority: "low",
    priorityLabel: "Thấp",
    status: "closed",
    statusLabel: "Đã đóng",
    createdAt: "11/11/2026 16:10",
    assignee: "Nguyễn Văn Super",
    contextSummary:
      "Khách hàng cần đổi thiết bị đăng nhập Smart Banking do điện thoại cũ bị mất và không nhận được mã kích hoạt OTP.",
    maskedChatSnippet: [
      {
        sender: "user",
        text: "Tôi bị mất máy, đổi máy mới không kích hoạt lại được app VietDigiBank, cần nhân viên mở khóa định danh.",
        time: "16:08",
      },
      {
        sender: "ai",
        text: "Em đã chuyển thông tin hỗ trợ cấp lại thiết bị bảo mật cho anh Long. Chuyên viên sẽ gọi điện thoại xác thực danh tính trong ít phút.",
        time: "16:10",
      },
    ],
    internalNotes: [
      "16:30 (Nguyễn Văn Super): Đã gọi điện qua video call eKYC xác minh khuôn mặt thành công. Thiết bị mới đã hoạt động bình thường.",
    ],
  },
];

export default function HandoffQueuePage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền RBAC
  const isAllowed = userRoles.some((role) =>
    ["ops", "compliance"].includes(role)
  );
  const canEdit = userRoles.includes("ops"); // True cho Ops & Superadmin
  const _isComplianceOnly = userRoles.includes("compliance") && !canEdit;

  // State dữ liệu & Bộ lọc
  const [tickets, setTickets] = useState<HandoffTicket[]>(INITIAL_HANDOFF_TICKETS);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // State Drawer Xem chi tiết & Xử lý
  const [selectedTicket, setSelectedTicket] = useState<HandoffTicket | null>(null);
  const [newNoteInput, setNewNoteInput] = useState<string>("");
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  // Mở Drawer chi tiết
  const handleOpenDetail = (ticket: HandoffTicket) => {
    setSelectedTicket(ticket);
    setNewNoteInput("");
    setActionSuccessMessage(null);
  };

  const handleCloseDetail = () => {
    setSelectedTicket(null);
    setActionSuccessMessage(null);
  };

  // Nút "Gán cho tôi" (Assign to me)
  const handleAssignToMe = () => {
    if (!selectedTicket || !canEdit) return;
    const currentUserName = user?.fullName || "Chuyên viên Ops";

    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === selectedTicket.id) {
          const timeStr = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          return {
            ...t,
            assignee: currentUserName,
            status: t.status === "new" ? "processing" : t.status,
            statusLabel: t.status === "new" ? "Đang xử lý" : t.statusLabel,
            internalNotes: [
              ...t.internalNotes,
              `${timeStr} (${currentUserName}): Đã tiếp nhận xử lý ticket này.`,
            ],
          };
        }
        return t;
      })
    );

    // Cập nhật selectedTicket hiển thị trong Drawer
    setSelectedTicket((prev) =>
      prev
        ? {
            ...prev,
            assignee: currentUserName,
            status: prev.status === "new" ? "processing" : prev.status,
            statusLabel: prev.status === "new" ? "Đang xử lý" : prev.statusLabel,
            internalNotes: [
              ...prev.internalNotes,
              `Vừa xong (${currentUserName}): Đã tiếp nhận xử lý ticket này.`,
            ],
          }
        : null
    );

    setActionSuccessMessage(`Đã gán ticket ${selectedTicket.id} cho ${currentUserName}!`);
    setTimeout(() => setActionSuccessMessage(null), 3500);
  };

  // Nút "Đổi trạng thái"
  const handleChangeStatus = (newStatus: HandoffStatus) => {
    if (!selectedTicket || !canEdit) return;
    const statusMap: Record<HandoffStatus, string> = {
      new: "Mới",
      processing: "Đang xử lý",
      contacted: "Đã liên hệ",
      closed: "Đã đóng",
    };
    const newStatusLabel = statusMap[newStatus];
    const currentUserName = user?.fullName || "Chuyên viên Ops";
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === selectedTicket.id) {
          return {
            ...t,
            status: newStatus,
            statusLabel: newStatusLabel,
            internalNotes: [
              ...t.internalNotes,
              `${timeStr} (${currentUserName}): Chuyển trạng thái sang "${newStatusLabel}".`,
            ],
          };
        }
        return t;
      })
    );

    setSelectedTicket((prev) =>
      prev
        ? {
            ...prev,
            status: newStatus,
            statusLabel: newStatusLabel,
            internalNotes: [
              ...prev.internalNotes,
              `Vừa xong (${currentUserName}): Chuyển trạng thái sang "${newStatusLabel}".`,
            ],
          }
        : null
    );

    setActionSuccessMessage(`Đã cập nhật trạng thái thành "${newStatusLabel}"!`);
    setTimeout(() => setActionSuccessMessage(null), 3500);
  };

  // Thêm ghi chú nội bộ
  const handleAddInternalNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !newNoteInput.trim() || !canEdit) return;

    const currentUserName = user?.fullName || "Chuyên viên Ops";
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newNote = `${timeStr} (${currentUserName}): ${newNoteInput.trim()}`;

    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === selectedTicket.id) {
          return {
            ...t,
            internalNotes: [...t.internalNotes, newNote],
          };
        }
        return t;
      })
    );

    setSelectedTicket((prev) =>
      prev
        ? {
            ...prev,
            internalNotes: [...prev.internalNotes, newNote],
          }
        : null
    );

    setNewNoteInput("");
    setActionSuccessMessage("Đã lưu ghi chú nội bộ thành công!");
    setTimeout(() => setActionSuccessMessage(null), 3000);
  };

  // Lọc và sắp xếp dữ liệu (ƯU TIÊN fraud_related LÊN ĐẦU)
  const sortedAndFilteredTickets = useMemo(() => {
    const filtered = tickets.filter((ticket) => {
      // Tìm kiếm
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matches =
          ticket.id.toLowerCase().includes(query) ||
          ticket.customerName.toLowerCase().includes(query) ||
          ticket.customerId.toLowerCase().includes(query) ||
          ticket.reasonLabel.toLowerCase().includes(query);
        if (!matches) return false;
      }

      // Lọc trạng thái
      if (statusFilter !== "all" && ticket.status !== statusFilter) {
        return false;
      }

      // Lọc ưu tiên
      if (priorityFilter !== "all" && ticket.priority !== priorityFilter) {
        return false;
      }

      return true;
    });

    // Sắp xếp: fraud_related lên đầu tiên, sau đó theo mức độ ưu tiên
    return [...filtered].sort((a, b) => {
      // Ưu tiên 1: fraud_related lên trước
      if (a.reason === "fraud_related" && b.reason !== "fraud_related") return -1;
      if (b.reason === "fraud_related" && a.reason !== "fraud_related") return 1;

      // Ưu tiên 2: Mức độ ưu tiên (urgent > high > medium > low)
      const priorityWeight: Record<HandoffPriority, number> = {
        urgent: 4,
        high: 3,
        medium: 2,
        low: 1,
      };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    });
  }, [tickets, statusFilter, priorityFilter, searchQuery]);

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
          Không có quyền truy cập Hàng đợi Hỗ trợ
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed mb-6">
          Trang <strong>Hàng đợi Yêu cầu Hỗ trợ (Handoff Queue)</strong> chỉ dành cho Cán bộ{" "}
          <strong>Vận hành (Bank Ops)</strong> và <strong>Tuân thủ (Compliance)</strong>.
          Tài khoản của bạn không được phép tiếp nhận hoặc can thiệp hàng đợi này.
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
        pageTitle={ADMIN_PAGE_CONFIG["/admin/handoff"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/handoff"].description}
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Hàng đợi Yêu cầu Hỗ trợ
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Tiếp nhận và xử lý các yêu cầu chuyển tiếp từ Trợ lý AI sang Chuyên viên Chăm sóc Khách hàng.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canEdit ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E8F0D9] text-[#285C4D] border border-[#285C4D]/20">
              <Headset size={15} weight="fill" />
              <span>Quyền Vận hành (Được nhận việc & xử lý)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-600 border border-neutral-300">
              <Eye size={15} weight="bold" />
              <span>Quyền Tuân thủ (Chỉ xem)</span>
            </span>
          )}
        </div>
      </div>

      {/* Thông báo thao tác thành công */}
      {actionSuccessMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 shadow-2xs animate-in fade-in slide-in-from-top-2 duration-200 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} weight="fill" className="text-emerald-600 shrink-0" />
            <span>{actionSuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccessMessage(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      )}

      {/* 2. Bộ lọc (Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Mã Ticket (VD: HND-8091), Tên khách..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all placeholder:text-neutral-400"
            />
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
              <option value="contacted">Đã liên hệ</option>
              <option value="closed">Đã đóng</option>
            </select>
          </div>

          {/* Lọc theo Mức ưu tiên */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Ưu tiên:
            </span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả mức độ</option>
              <option value="urgent">Khẩn cấp</option>
              <option value="high">Cao</option>
              <option value="medium">Trung bình</option>
              <option value="low">Thấp</option>
            </select>
          </div>

          {/* Nút đặt lại */}
          <div className="lg:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setPriorityFilter("all");
              }}
              title="Đặt lại bộ lọc"
              className="w-full sm:w-auto p-2 rounded-xl text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors border border-neutral-200 flex items-center justify-center gap-1.5 text-xs"
            >
              <ArrowsClockwise size={15} weight="bold" />
              <span className="sm:hidden">Đặt lại</span>
            </button>
          </div>
        </div>

        {/* Chú giải ưu tiên Fraud Related */}
        <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
          <span className="flex items-center gap-1.5 text-emerald-800">
            <ShieldWarning size={14} weight="fill" className="text-red-600" />
            <span>Hệ thống tự động xếp các yêu cầu liên quan đến <strong>Gian lận (Fraud)</strong> lên đầu hàng đợi.</span>
          </span>
          <span>
            Hiển thị <strong className="text-neutral-800">{sortedAndFilteredTickets.length}</strong> yêu cầu
          </span>
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu Hàng Đợi (Data Table) */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-3.5 py-3">
                  Mã Ticket
                </th>
                <th scope="col" className="px-3.5 py-3">
                  Khách hàng
                </th>
                <th scope="col" className="px-3.5 py-3">
                  Lý do chuyển tiếp
                </th>
                <th scope="col" className="px-3.5 py-3 hidden sm:table-cell">
                  Mức ưu tiên
                </th>
                <th scope="col" className="px-3.5 py-3">
                  Trạng thái
                </th>
                <th scope="col" className="px-3.5 py-3 hidden md:table-cell">
                  Người phụ trách
                </th>
                <th scope="col" className="px-3.5 py-3 text-right">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {sortedAndFilteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 py-8 text-center text-xs text-neutral-400">
                    Không có yêu cầu hỗ trợ nào trong hàng đợi.
                  </td>
                </tr>
              ) : (
                sortedAndFilteredTickets.map((ticket) => {
                  const isFraud = ticket.reason === "fraud_related";

                  return (
                    <tr
                      key={ticket.id}
                      className={`hover:bg-neutral-50/80 transition-colors ${
                        isFraud ? "bg-red-50/20" : ""
                      }`}
                    >
                      {/* Mã Ticket */}
                      <td className="px-3.5 py-3.5 whitespace-nowrap font-mono font-bold text-neutral-900">
                        <div className="flex items-center gap-1.5">
                          {isFraud && (
                            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" title="Cần xử lý khẩn" />
                          )}
                          <span>{ticket.id}</span>
                        </div>
                      </td>

                      {/* Khách hàng */}
                      <td className="px-3.5 py-3.5 whitespace-nowrap">
                        <p className="font-semibold text-neutral-900 text-xs leading-tight">
                          {ticket.customerName}
                        </p>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                          {ticket.customerId} • {ticket.customerPhone}
                        </p>
                      </td>

                      {/* Lý do */}
                      <td className="px-3.5 py-3.5 max-w-[260px]">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            ticket.reason === "fraud_related"
                              ? "bg-red-100 text-red-800"
                              : ticket.reason === "ai_uncertain"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {ticket.reason === "fraud_related"
                            ? "Gian lận"
                            : ticket.reason === "ai_uncertain"
                            ? "AI không chắc chắn"
                            : "Khách yêu cầu"}
                        </span>
                        <p className="text-[11px] text-neutral-600 truncate mt-1" title={ticket.contextSummary}>
                          {ticket.contextSummary}
                        </p>
                      </td>

                      {/* Mức ưu tiên */}
                      <td className="px-3.5 py-3.5 whitespace-nowrap hidden sm:table-cell">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ticket.priority === "urgent"
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : ticket.priority === "high"
                              ? "bg-orange-50 text-orange-700 border border-orange-200"
                              : ticket.priority === "medium"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-neutral-100 text-neutral-600"
                          }`}
                        >
                          {ticket.priorityLabel}
                        </span>
                      </td>

                      {/* Trạng thái */}
                      <td className="px-3.5 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ticket.status === "new"
                              ? "bg-red-100 text-red-800"
                              : ticket.status === "processing"
                              ? "bg-blue-100 text-blue-800"
                              : ticket.status === "contacted"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-neutral-100 text-neutral-700"
                          }`}
                        >
                          {ticket.statusLabel}
                        </span>
                      </td>

                      {/* Người phụ trách */}
                      <td className="px-3.5 py-3.5 whitespace-nowrap hidden md:table-cell">
                        <span
                          className={
                            ticket.assignee === "Chưa phân công"
                              ? "text-neutral-400 italic text-[11px]"
                              : "font-medium text-neutral-800 text-[11px]"
                          }
                        >
                          {ticket.assignee}
                        </span>
                      </td>

                      {/* Hành động */}
                      <td className="px-3.5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(ticket)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors cursor-pointer shadow-2xs"
                        >
                          {canEdit ? (
                            <>
                              <Headset size={13} weight="bold" />
                              <span>Xử lý</span>
                            </>
                          ) : (
                            <>
                              <Eye size={13} weight="bold" />
                              <span>Xem</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. DRAWER XEM CHI TIẾT & XỬ LÝ (SLIDE-IN DRAWER) */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Header Drawer */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    selectedTicket.reason === "fraud_related"
                      ? "bg-red-100 text-red-700"
                      : "bg-[#E8F0D9] text-[#285C4D]"
                  }`}
                >
                  <Headset size={20} weight="fill" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                      Ticket #{selectedTicket.id}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        selectedTicket.status === "new"
                          ? "bg-red-100 text-red-800"
                          : selectedTicket.status === "processing"
                          ? "bg-blue-100 text-blue-800"
                          : selectedTicket.status === "contacted"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      {selectedTicket.statusLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {selectedTicket.customerName} ({selectedTicket.customerId}) • {selectedTicket.createdAt}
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

            {/* Nội dung Drawer (Cuộn dọc) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
              {/* Thẻ tóm tắt thông tin */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Lý do chuyển tiếp:</span>
                  <span className="font-bold text-neutral-900">{selectedTicket.reasonLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Mức ưu tiên:</span>
                  <span className="font-bold text-red-700 uppercase tracking-wider text-[11px]">
                    {selectedTicket.priorityLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Số điện thoại liên hệ:</span>
                  <span className="font-mono font-semibold text-neutral-800">
                    {selectedTicket.customerPhone}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Người phụ trách hiện tại:</span>
                  <span className="font-semibold text-neutral-900">
                    {selectedTicket.assignee}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-700 pt-1.5 border-t border-neutral-200/60 leading-relaxed font-medium">
                  {selectedTicket.contextSummary}
                </p>
              </div>

              {/* Ngữ cảnh đối thoại gần nhất (Đã che thông tin nhạy cảm) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                    Ngữ cảnh hội thoại AI gần nhất (Đã che dữ liệu nhạy cảm)
                  </span>
                  <span className="text-[10px] text-neutral-400">Masked PII</span>
                </div>

                <div className="p-3 rounded-xl bg-neutral-100/80 border border-neutral-200 space-y-2.5 max-h-56 overflow-y-auto">
                  {selectedTicket.maskedChatSnippet.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <span className="text-[9px] text-neutral-400 px-1 mb-0.5">
                        {msg.sender === "user" ? selectedTicket.customerName : "AI Assistant"} • {msg.time}
                      </span>
                      <div
                        className={`p-2.5 rounded-xl max-w-[85%] text-xs leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-[#E8F0D9] text-neutral-900 rounded-tr-xs font-medium"
                            : "bg-white text-neutral-800 border border-neutral-200/90 rounded-tl-xs shadow-2xs"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lịch sử ghi chú nội bộ */}
              <div className="space-y-1.5">
                <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                  Ghi chú nội bộ chuyên viên (Internal Notes)
                </span>
                {selectedTicket.internalNotes.length === 0 ? (
                  <p className="text-neutral-400 italic text-[11px] p-2 bg-neutral-50 rounded-lg border border-neutral-200">
                    Chưa có ghi chú nào cho yêu cầu này.
                  </p>
                ) : (
                  <div className="p-2.5 rounded-xl bg-neutral-100/70 border border-neutral-200 space-y-1.5 text-[11px] max-h-36 overflow-y-auto">
                    {selectedTicket.internalNotes.map((note, idx) => (
                      <div key={idx} className="text-neutral-700 flex items-start gap-1.5">
                        <span className="text-[#285C4D] font-bold shrink-0">•</span>
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* KHU VỰC THAO TÁC CỦA OPS */}
              {canEdit ? (
                <div className="space-y-3 pt-2 border-t border-neutral-200">
                  {/* Nút Gán cho tôi & Đổi trạng thái nhanh */}
                  <div className="space-y-2">
                    <span className="font-bold text-neutral-800 block text-xs">
                      Hành động xử lý:
                    </span>

                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Nút "Gán cho tôi" */}
                      <button
                        type="button"
                        onClick={handleAssignToMe}
                        className="px-3 py-1.5 rounded-xl bg-[#E8F0D9] text-[#285C4D] hover:bg-[#DDEBCF] font-semibold text-xs transition-colors inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                      >
                        <UserPlus size={14} weight="bold" />
                        <span>Gán cho tôi</span>
                      </button>

                      {/* Các nút đổi trạng thái */}
                      <button
                        type="button"
                        onClick={() => handleChangeStatus("contacted")}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 font-semibold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle size={14} weight="bold" />
                        <span>Đã liên hệ</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleChangeStatus("closed")}
                        className="px-3 py-1.5 rounded-xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-300 font-semibold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check size={14} weight="bold" />
                        <span>Đã đóng ticket</span>
                      </button>
                    </div>
                  </div>

                  {/* Form thêm ghi chú nội bộ */}
                  <form onSubmit={handleAddInternalNote} className="space-y-1.5">
                    <label className="font-bold text-neutral-800 block text-xs">
                      Thêm ghi chú nội bộ:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newNoteInput}
                        onChange={(e) => setNewNoteInput(e.target.value)}
                        placeholder="Nhập ghi chú xử lý (VD: Đã gọi điện cho khách lúc 16:00...)"
                        className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none placeholder:text-neutral-400"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold text-xs transition-colors flex items-center gap-1 shadow-2xs shrink-0 cursor-pointer"
                      >
                        <PaperPlaneTilt size={13} weight="bold" />
                        <span>Lưu</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                /* CHẾ ĐỘ READ-ONLY DÀNH CHO COMPLIANCE */
                <div className="p-3 rounded-xl bg-neutral-100 text-neutral-600 space-y-1 border border-neutral-200 text-[11px]">
                  <p className="font-bold text-neutral-800 flex items-center gap-1">
                    <Eye size={14} weight="bold" />
                    Chế độ Xem Tuân thủ (Read-Only)
                  </p>
                  <p className="text-neutral-500 leading-relaxed">
                    Tài khoản của bạn chỉ có quyền kiểm toán hàng đợi chuyển tiếp. Các nút nhận việc, đổi trạng thái và ghi chú nội bộ dành riêng cho Cán bộ Vận hành (Bank Ops).
                  </p>
                </div>
              )}
            </div>

            {/* Footer Drawer */}
            <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-neutral-500 font-mono">
                ID: {selectedTicket.id}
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
