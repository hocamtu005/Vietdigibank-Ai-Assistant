"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  UploadSimple,
  MagnifyingGlass,
  CheckCircle,
  Clock,
  XCircle,
  BookOpen,
  FileText,
  X,
  Eye,
  Check,
  ArrowsClockwise,
  Sparkle,
  LockKey,
  CaretRight,
  Question,
  Percent,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";

// Kiểu dữ liệu tài liệu RAG
export type DocumentType = "interest_rate" | "terms" | "faq";
export type DocumentStatus = "published" | "draft" | "revoked";

export interface DocumentChunk {
  id: string;
  text: string;
  score?: number;
}

export interface DocumentChangelog {
  version: string;
  date: string;
  author: string;
  changes: string;
}

export interface DocumentItem {
  id: string; // DOC-KB-01
  title: string;
  type: DocumentType;
  typeLabel: string;
  version: string;
  effectiveDate: string;
  status: DocumentStatus;
  statusLabel: string;
  author: string;
  summary: string;
  changelog: DocumentChangelog[];
  chunks: DocumentChunk[];
}

// 6 Tài liệu mẫu đại diện cho Knowledge Base của Ngân hàng
const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: "DOC-KB-01",
    title: "Biểu lãi suất tiền gửi tiết kiệm cá nhân tháng 11/2026",
    type: "interest_rate",
    typeLabel: "Lãi suất",
    version: "v3.2",
    effectiveDate: "01/11/2026",
    status: "published",
    statusLabel: "Đã phát hành",
    author: "Hoàng Thị System Admin",
    summary:
      "Quy định khung lãi suất tiền gửi có kỳ hạn (1 đến 36 tháng) và không kỳ hạn tại quầy và trực tuyến trên ứng dụng VietDigiBank.",
    changelog: [
      {
        version: "v3.2",
        date: "01/11/2026",
        author: "Hoàng Thị System Admin",
        changes: "Tăng 0.3%/năm cho kỳ hạn 12 tháng trực tuyến (đạt 6.2%/năm).",
      },
      {
        version: "v3.1",
        date: "01/10/2026",
        author: "Phạm Văn Compliance",
        changes: "Điều chỉnh điều kiện rút trước hạn theo Thông tư 04/2022/TT-NHNN.",
      },
    ],
    chunks: [
      {
        id: "CHK-01-A",
        text: "Kỳ hạn 1 tháng đến 5 tháng: Lãi suất 3.8%/năm. Kỳ hạn 6 tháng đến 9 tháng: Lãi suất 5.1%/năm. Kỳ hạn 12 tháng: Lãi suất 6.2%/năm (áp dụng gửi online).",
      },
      {
        id: "CHK-01-B",
        text: "Rút trước hạn: Khách hàng rút một phần hoặc toàn bộ gốc trước ngày đáo hạn sẽ được hưởng lãi suất không kỳ hạn hiện hành (0.5%/năm) tính trên số ngày gửi thực tế.",
      },
      {
        id: "CHK-01-C",
        text: "Ưu đãi cộng thêm 0.2%/năm cho khách hàng số tuổi từ 55 tuổi trở lên hoặc số dư tích lũy từ 500 triệu đồng trở lên.",
      },
    ],
  },
  {
    id: "DOC-KB-02",
    title: "Điều khoản & Điều kiện sử dụng dịch vụ Ngân hàng số VietDigiBank",
    type: "terms",
    typeLabel: "Điều khoản",
    version: "v2.0",
    effectiveDate: "15/09/2026",
    status: "published",
    statusLabel: "Đã phát hành",
    author: "Phạm Văn Compliance",
    summary:
      "Văn bản pháp lý nền tảng quy định quyền lợi, nghĩa vụ của khách hàng và ngân hàng trong việc bảo mật tài khoản, xác thực sinh trắc học và miễn trừ trách nhiệm.",
    changelog: [
      {
        version: "v2.0",
        date: "15/09/2026",
        author: "Phạm Văn Compliance",
        changes: "Bổ sung điều khoản xác thực khuôn mặt bắt buộc cho giao dịch trên 10 triệu đồng.",
      },
    ],
    chunks: [
      {
        id: "CHK-02-A",
        text: "Khách hàng có trách nhiệm bảo mật thông tin đăng nhập, mã OTP và thiết bị cá nhân. Mọi giao dịch được xác thực bằng mật khẩu và OTP hợp lệ được coi là giao dịch của chính khách hàng.",
      },
      {
        id: "CHK-02-B",
        text: "Ngân hàng được quyền tạm khóa giao dịch trực tuyến khi phát hiện dấu hiệu xâm nhập trái phép, thiết bị can thiệp hệ thống (root/jailbreak) hoặc vị trí đăng nhập bất thường.",
      },
    ],
  },
  {
    id: "DOC-KB-03",
    title: "Bộ câu hỏi thường gặp (FAQ) về Gói vay tiêu dùng tín chấp AI",
    type: "faq",
    typeLabel: "FAQ",
    version: "v1.1",
    effectiveDate: "05/11/2026",
    status: "draft",
    statusLabel: "Nháp",
    author: "Hoàng Thị System Admin",
    summary:
      "Tổng hợp câu trả lời mẫu cho các thắc mắc của khách hàng về điều kiện duyệt vay tự động, chỉ số DTI, thời gian giải ngân và hồ sơ cần chuẩn bị.",
    changelog: [
      {
        version: "v1.1",
        date: "05/11/2026",
        author: "Hoàng Thị System Admin",
        changes: "Thêm mục giải thích công thức DTI (Nợ / Thu nhập <= 50%).",
      },
    ],
    chunks: [
      {
        id: "CHK-03-A",
        text: "Hỏi: Tôi không có bảng lương công ty có vay được không? Đáp: AI có thể đánh giá luồng tiền thu nhập thông qua lịch sử giao dịch số dư 6 tháng gần nhất trên tài khoản VietDigiBank.",
      },
      {
        id: "CHK-03-B",
        text: "Hỏi: Chỉ số DTI là gì? Đáp: DTI (Debt-to-Income) là tỷ lệ tổng nghĩa vụ nợ hàng tháng trên tổng thu nhập. Ngân hàng yêu cầu DTI không vượt quá 50% để được sơ duyệt.",
      },
    ],
  },
  {
    id: "DOC-KB-04",
    title: "Hướng dẫn cài đặt sinh trắc học và kích hoạt Smart OTP an toàn",
    type: "faq",
    typeLabel: "FAQ",
    version: "v1.5",
    effectiveDate: "20/10/2026",
    status: "published",
    statusLabel: "Đã phát hành",
    author: "Phạm Văn Compliance",
    summary:
      "Tài liệu hướng dẫn khách hàng quét chip CCCD qua kết nối NFC trên điện thoại thông minh để đồng bộ dữ liệu với Cơ sở dữ liệu quốc gia về dân cư.",
    changelog: [
      {
        version: "v1.5",
        date: "20/10/2026",
        author: "Phạm Văn Compliance",
        changes: "Bổ sung xử lý lỗi không nhận diện chip NFC trên một số dòng máy Android.",
      },
    ],
    chunks: [
      {
        id: "CHK-04-A",
        text: "Bước 1: Bật tính năng NFC trên cài đặt điện thoại. Bước 2: Đặt mặt sau thẻ CCCD gắn chip sát vào cụm camera của điện thoại và giữ yên trong 3-5 giây cho đến khi có âm báo thành công.",
      },
      {
        id: "CHK-04-B",
        text: "Sau khi cập nhật sinh trắc học thành công, hạn mức chuyển tiền một lần lên đến 500 triệu đồng và hạn mức ngày lên đến 2 tỷ đồng.",
      },
    ],
  },
  {
    id: "DOC-KB-05",
    title: "Chính sách biểu phí dịch vụ thẻ ghi nợ quốc tế phát hành năm 2025",
    type: "terms",
    typeLabel: "Điều khoản",
    version: "v1.0",
    effectiveDate: "01/01/2025",
    status: "revoked",
    statusLabel: "Thu hồi",
    author: "Hoàng Thị System Admin",
    summary:
      "Biểu phí cũ quy định thu phí chuyển đổi ngoại tệ 2.5% và phí thường niên thẻ quốc tế. Đã hết hiệu lực và được thay thế bằng gói miễn phí số 2026.",
    changelog: [
      {
        version: "v1.0",
        date: "01/01/2025",
        author: "Hoàng Thị System Admin",
        changes: "Ban hành biểu phí thẻ năm 2025.",
      },
      {
        version: "v1.0-revoked",
        date: "01/01/2026",
        author: "Phạm Văn Compliance",
        changes: "Thu hồi văn bản, áp dụng chính sách Zero-Fee toàn diện 2026.",
      },
    ],
    chunks: [
      {
        id: "CHK-05-A",
        text: "Lưu ý: Văn bản này đã hết hiệu lực. Khách hàng sử dụng thẻ quốc tế VietDigiBank Visa/Mastercard từ năm 2026 được miễn 100% phí phát hành và phí thường niên trọn đời.",
      },
    ],
  },
  {
    id: "DOC-KB-06",
    title: "Chính sách lãi suất cho vay ưu đãi mua nhà & xe quý 4/2026",
    type: "interest_rate",
    typeLabel: "Lãi suất",
    version: "v4.0",
    effectiveDate: "15/11/2026",
    status: "draft",
    statusLabel: "Nháp",
    author: "Hoàng Thị System Admin",
    summary:
      "Dự thảo chương trình kích cầu tín dụng mua nhà ở xã hội và mua xe ô tô điện VinFast với lãi suất cố định 6.5%/năm trong 2 năm đầu tiên.",
    changelog: [
      {
        version: "v4.0",
        date: "10/11/2026",
        author: "Hoàng Thị System Admin",
        changes: "Khởi tạo bản nháp chương trình quý 4/2026 gửi Phòng Tuân thủ duyệt.",
      },
    ],
    chunks: [
      {
        id: "CHK-06-A",
        text: "Gói vay Mua nhà An Cư: Lãi suất cố định 6.5%/năm trong 24 tháng đầu tiên. Hạn mức vay tối đa 80% giá trị định giá tài sản bảo đảm. Thời gian vay lên đến 30 năm.",
      },
      {
        id: "CHK-06-B",
        text: "Ân hạn trả nợ gốc lên đến 24 tháng đầu. Miễn phí trả nợ trước hạn từ năm thứ 5 của hợp đồng tín dụng.",
      },
    ],
  },
];

export default function KnowledgeBasePage() {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền RBAC: Chỉ system_admin và compliance (hoặc superadmin)
  const isAllowed = userRoles.some((role) =>
    ["system_admin", "compliance"].includes(role)
  );

  // State dữ liệu & Bộ lọc
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // State Drawer xem chi tiết & Thử truy vấn
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [testQueryInput, setTestQueryInput] = useState("");
  const [queryResults, setQueryResults] = useState<Array<{ id: string; text: string; score: number }> | null>(null);
  const [isQuerying, setIsQuerying] = useState(false);

  // State Modal tải lên tài liệu mới
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<DocumentType>("interest_rate");
  const [newVersion, setNewVersion] = useState("v1.0");
  const [newSummary, setNewSummary] = useState("");
  const [newChunkText, setNewChunkText] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mở Drawer chi tiết
  const handleOpenDetail = (doc: DocumentItem) => {
    setSelectedDoc(doc);
    setTestQueryInput("");
    setQueryResults(null);
  };

  const handleCloseDetail = () => {
    setSelectedDoc(null);
    setQueryResults(null);
  };

  // Thử truy vấn (Semantic Search Sandbox)
  const handleRunTestQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoc || !testQueryInput.trim()) return;

    setIsQuerying(true);

    setTimeout(() => {
      // Giả lập trích xuất vector chunks kèm điểm tương đồng
      const chunks = selectedDoc.chunks.map((chk, idx) => {
        // Sinh điểm tương đồng giả lập 80% - 98%
        const simulatedScore = +(0.95 - idx * 0.08 + Math.random() * 0.04).toFixed(3);
        return {
          id: chk.id,
          text: chk.text,
          score: Math.min(Math.max(simulatedScore, 0.65), 0.99),
        };
      });

      // Sắp xếp điểm cao nhất lên đầu
      chunks.sort((a, b) => b.score - a.score);

      setQueryResults(chunks);
      setIsQuerying(false);
    }, 500);
  };

  // Đổi trạng thái tài liệu: "Phê duyệt" (published) hoặc "Thu hồi" (revoked)
  const handleChangeStatus = (docId: string, newStatus: DocumentStatus) => {
    const statusTextMap: Record<DocumentStatus, string> = {
      published: "Đã phát hành",
      draft: "Nháp",
      revoked: "Thu hồi",
    };

    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === docId) {
          return {
            ...doc,
            status: newStatus,
            statusLabel: statusTextMap[newStatus],
          };
        }
        return doc;
      })
    );

    if (selectedDoc && selectedDoc.id === docId) {
      setSelectedDoc((prev) =>
        prev
          ? {
              ...prev,
              status: newStatus,
              statusLabel: statusTextMap[newStatus],
            }
          : null
      );
    }

    const actionMsg =
      newStatus === "published"
        ? "Đã phê duyệt và đưa tài liệu vào kho tri thức RAG trực tuyến!"
        : "Đã thu hồi tài liệu khỏi kho tri thức RAG!";
    setToastMessage(actionMsg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Xử lý tạo tài liệu mới (Upload)
  const handleCreateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const typeLabelMap: Record<DocumentType, string> = {
      interest_rate: "Lãi suất",
      terms: "Điều khoản",
      faq: "FAQ",
    };

    const newDocId = `DOC-KB-0${documents.length + 1}`;
    const dateStr = new Date().toLocaleDateString("vi-VN");
    const authorName = user?.fullName || "System Admin";

    const newDoc: DocumentItem = {
      id: newDocId,
      title: newTitle.trim(),
      type: newType,
      typeLabel: typeLabelMap[newType],
      version: newVersion.trim() || "v1.0",
      effectiveDate: dateStr,
      status: "draft",
      statusLabel: "Nháp",
      author: authorName,
      summary: newSummary.trim() || "Tài liệu mới tải lên.",
      changelog: [
        {
          version: newVersion.trim() || "v1.0",
          date: dateStr,
          author: authorName,
          changes: "Khởi tạo tài liệu bản nháp.",
        },
      ],
      chunks: [
        {
          id: `CHK-${newDocId}-01`,
          text: newChunkText.trim() || newSummary.trim() || "Nội dung trích xuất cơ sở.",
        },
      ],
    };

    setDocuments([newDoc, ...documents]);
    setIsUploadModalOpen(false);
    setNewTitle("");
    setNewSummary("");
    setNewChunkText("");

    setToastMessage(`Đã tải lên tài liệu mới #${newDocId} dưới dạng Bản nháp thành công!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Lọc tài liệu theo từ khóa, trạng thái và loại
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      // Tìm theo tên
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          doc.title.toLowerCase().includes(q) ||
          doc.id.toLowerCase().includes(q) ||
          doc.summary.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Lọc theo trạng thái
      if (statusFilter !== "all" && doc.status !== statusFilter) {
        return false;
      }

      // Lọc theo loại
      if (typeFilter !== "all" && doc.type !== typeFilter) {
        return false;
      }

      return true;
    });
  }, [documents, searchQuery, statusFilter, typeFilter]);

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
          Không có quyền quản lý Tri thức RAG
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed mb-6">
          Trang <strong>Quản lý Tri thức RAG (Knowledge Base)</strong> chỉ dành riêng cho{" "}
          <strong>Quản trị viên Hệ thống (System Admin)</strong> và <strong>Cán bộ Tuân thủ (Compliance)</strong>.
          Tài khoản Vận hành (Bank Ops) không được phép can thiệp kho văn bản pháp lý của trợ lý AI.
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
  // GIAO DIỆN CHÍNH (SYSTEM ADMIN & COMPLIANCE)
  // -------------------------------------------------------------
  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/knowledge-base"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/knowledge-base"].description}
        actions={
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#285C4D] px-3 py-2 text-xs font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#204A3E]"
          >
            <UploadSimple size={16} weight="bold" />
            <span>Tải lên tài liệu mới</span>
          </button>
        }
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Quản lý Tri thức RAG
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Quản lý các tài liệu (lãi suất, điều khoản, FAQ) để AI sử dụng khi tư vấn khách hàng.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Nút "Tải lên tài liệu mới" (nền xanh Forest Green, icon Upload) */}
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <UploadSimple size={16} weight="bold" />
            <span>Tải lên tài liệu mới</span>
          </button>
        </div>
      </div>

      {/* Toast thông báo hành động */}
      {toastMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 shadow-2xs animate-in fade-in slide-in-from-top-2 duration-200 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} weight="fill" className="text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      )}

      {/* 2. Bộ lọc (Filter Bar) */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Ô tìm kiếm theo Tên tài liệu */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <MagnifyingGlass size={16} weight="bold" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Tên tài liệu (VD: Biểu lãi suất, Điều khoản...)"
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
              <option value="published">Đã phát hành</option>
              <option value="draft">Nháp</option>
              <option value="revoked">Thu hồi</option>
            </select>
          </div>

          {/* Lọc theo Loại tài liệu */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
              Loại:
            </span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full py-2 px-2.5 text-xs rounded-xl border border-neutral-300 bg-white text-neutral-800 font-medium focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">Tất cả loại tài liệu</option>
              <option value="interest_rate">Lãi suất</option>
              <option value="terms">Điều khoản</option>
              <option value="faq">FAQ</option>
            </select>
          </div>

          {/* Nút đặt lại */}
          <div className="lg:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setTypeFilter("all");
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
            Tìm thấy <strong className="text-neutral-800">{filteredDocuments.length}</strong> tài liệu RAG
          </span>
          <span className="text-[11px] text-neutral-400">
            Hỗ trợ vector embedding & trích xuất ngữ cảnh RAG thời gian thực
          </span>
        </div>
      </div>

      {/* 3. Bảng Dữ Liệu (Data Table) - Padding nhỏ gọn px-2 py-3, Responsive */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-3.5 py-3">
                  Tên tài liệu
                </th>
                <th scope="col" className="px-3 py-3">
                  Loại
                </th>
                <th scope="col" className="px-3 py-3">
                  Phiên bản
                </th>
                <th scope="col" className="px-3 py-3 hidden sm:table-cell">
                  Ngày hiệu lực
                </th>
                <th scope="col" className="px-3 py-3">
                  Trạng thái
                </th>
                <th scope="col" className="px-3 py-3 hidden md:table-cell">
                  Người tạo
                </th>
                <th scope="col" className="px-3.5 py-3 text-right">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredDocuments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 py-8 text-center text-xs text-neutral-400">
                    Không tìm thấy tài liệu nào phù hợp với bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredDocuments.map((doc) => {
                  return (
                    <tr
                      key={doc.id}
                      className="hover:bg-neutral-50/80 transition-colors"
                    >
                      {/* 1. Tên tài liệu */}
                      <td className="px-3.5 py-3 max-w-[280px]">
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(doc)}
                          className="text-left font-bold text-neutral-900 text-xs hover:text-[#285C4D] hover:underline transition-colors block leading-tight cursor-pointer"
                        >
                          {doc.title}
                        </button>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                          {doc.id}
                        </p>
                      </td>

                      {/* 2. Loại tài liệu */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-100 text-neutral-700">
                          {doc.type === "interest_rate" ? (
                            <Percent size={11} weight="bold" className="text-emerald-700" />
                          ) : doc.type === "terms" ? (
                            <FileText size={11} weight="bold" className="text-blue-700" />
                          ) : (
                            <Question size={11} weight="bold" className="text-purple-700" />
                          )}
                          <span>{doc.typeLabel}</span>
                        </span>
                      </td>

                      {/* 3. Phiên bản */}
                      <td className="px-3 py-3 whitespace-nowrap font-mono font-bold text-neutral-800">
                        {doc.version}
                      </td>

                      {/* 4. Ngày hiệu lực */}
                      <td className="px-3 py-3 whitespace-nowrap text-neutral-500 hidden sm:table-cell">
                        {doc.effectiveDate}
                      </td>

                      {/* 5. Trạng thái: "Đã phát hành" = xanh lá, "Nháp" = vàng, "Thu hồi" = đỏ */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        {doc.status === "published" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle size={11} weight="fill" className="shrink-0" />
                            <span>Đã phát hành</span>
                          </span>
                        ) : doc.status === "draft" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                            <Clock size={11} weight="fill" className="shrink-0" />
                            <span>Nháp</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                            <XCircle size={11} weight="fill" className="shrink-0" />
                            <span>Thu hồi</span>
                          </span>
                        )}
                      </td>

                      {/* 6. Người tạo */}
                      <td className="px-3 py-3 whitespace-nowrap text-neutral-600 hidden md:table-cell">
                        {doc.author}
                      </td>

                      {/* 7. Hành động (Phê duyệt hoặc Thu hồi) */}
                      <td className="px-3.5 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {doc.status === "draft" && (
                            <button
                              type="button"
                              onClick={() => handleChangeStatus(doc.id, "published")}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors cursor-pointer shadow-2xs"
                              title="Phê duyệt đưa vào kho tri thức RAG"
                            >
                              <Check size={12} weight="bold" />
                              <span>Phê duyệt</span>
                            </button>
                          )}

                          {doc.status === "published" && (
                            <button
                              type="button"
                              onClick={() => handleChangeStatus(doc.id, "revoked")}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors cursor-pointer"
                              title="Thu hồi tài liệu này"
                            >
                              <XCircle size={12} weight="bold" />
                              <span>Thu hồi</span>
                            </button>
                          )}

                          {doc.status === "revoked" && (
                            <button
                              type="button"
                              onClick={() => handleChangeStatus(doc.id, "published")}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors cursor-pointer"
                              title="Khôi phục phát hành"
                            >
                              <ArrowsClockwise size={12} weight="bold" />
                              <span>Khôi phục</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleOpenDetail(doc)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors cursor-pointer"
                          >
                            <Eye size={12} weight="bold" />
                            <span>Chi tiết</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. DRAWER CHI TIẾT TÀI LIỆU & THỬ TRUY VẤN (RAG SANDBOX) */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Header Drawer */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
                  <BookOpen size={20} weight="fill" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                      {selectedDoc.id} • {selectedDoc.version}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        selectedDoc.status === "published"
                          ? "bg-emerald-100 text-emerald-800"
                          : selectedDoc.status === "draft"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {selectedDoc.statusLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Loại: {selectedDoc.typeLabel} • Hiệu lực từ: {selectedDoc.effectiveDate}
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
              {/* Tên & Nội dung tóm tắt */}
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <h4 className="font-bold text-sm text-neutral-900 leading-snug">
                  {selectedDoc.title}
                </h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {selectedDoc.summary}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-neutral-200/70 text-[11px] text-neutral-500">
                  <span>Người tạo: <strong>{selectedDoc.author}</strong></span>
                  <span>Tổng số chunks: <strong>{selectedDoc.chunks.length}</strong></span>
                </div>
              </div>

              {/* KHU VỰC THỬ TRUY VẤN (RAG QUERY SANDBOX) */}
              <div className="p-3.5 rounded-xl bg-emerald-950 text-white space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    <Sparkle size={15} weight="fill" />
                    <span>Thử truy vấn RAG (Semantic Search Sandbox)</span>
                  </div>
                  <span className="text-[10px] text-emerald-300 font-mono">Cosine Similarity</span>
                </div>

                <p className="text-[11px] text-neutral-300 leading-relaxed">
                  Nhập câu hỏi để kiểm tra khả năng trích xuất các đoạn văn bản (chunks) từ tài liệu này mà Trợ lý AI sẽ tham chiếu.
                </p>

                <form onSubmit={handleRunTestQuery} className="flex gap-2">
                  <input
                    type="text"
                    value={testQueryInput}
                    onChange={(e) => setTestQueryInput(e.target.value)}
                    placeholder="VD: Lãi suất kỳ hạn 12 tháng online là bao nhiêu?..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <button
                    type="submit"
                    disabled={isQuerying}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-neutral-950 font-bold text-xs transition-colors flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {isQuerying ? "Đang dò..." : "Dò chunks"}
                  </button>
                </form>

                {/* Kết quả trích xuất Chunks */}
                {queryResults && (
                  <div className="space-y-2 pt-1 border-t border-white/10">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">
                      Các đoạn văn bản phù hợp nhất ({queryResults.length}):
                    </span>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {queryResults.map((chunk, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-neutral-200 space-y-1"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-mono text-emerald-400 font-bold">
                              #{chunk.id}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300 font-bold font-mono">
                              Độ khớp: {(chunk.score * 100).toFixed(1)}%
                            </span>
                          </div>
                          <p className="text-[11px] leading-relaxed text-neutral-100">
                            &ldquo;{chunk.text}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Lịch sử thay đổi (Changelog / Version History) */}
              <div className="space-y-2">
                <span className="font-bold text-neutral-800 uppercase tracking-wider block text-[10px]">
                  Lịch sử thay đổi & Phiên bản (Changelog)
                </span>

                <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-100">
                  {selectedDoc.changelog.map((log, index) => (
                    <div key={index} className="p-3 bg-white space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-neutral-900">
                          {log.version}
                        </span>
                        <span className="text-[10px] text-neutral-400">{log.date}</span>
                      </div>
                      <p className="text-xs text-neutral-700 leading-relaxed">
                        {log.changes}
                      </p>
                      <p className="text-[10px] text-neutral-400">
                        Thực hiện bởi: {log.author}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Drawer */}
            <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-neutral-400 font-mono">
                {selectedDoc.id}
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

      {/* 5. MODAL TẢI LÊN TÀI LIỆU MỚI (UPLOAD MODAL) */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header Modal */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
                  <UploadSimple size={20} weight="bold" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                    Tải lên Tài liệu RAG Mới
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Bổ sung văn bản nghiệp vụ vào kho tri thức trợ lý AI
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/60 transition-colors"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* Form Modal */}
            <form onSubmit={handleCreateDocument} className="p-5 space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-neutral-800 block text-xs">
                  Tên tài liệu:
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="VD: Biểu phí giao dịch quốc tế mới 2026..."
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-neutral-800 block text-xs">
                    Loại tài liệu:
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as DocumentType)}
                    className="w-full py-2 px-2.5 rounded-xl border border-neutral-300 bg-white font-medium text-neutral-800 focus:border-[#285C4D] focus:outline-none"
                  >
                    <option value="interest_rate">Lãi suất</option>
                    <option value="terms">Điều khoản</option>
                    <option value="faq">FAQ</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-800 block text-xs">
                    Phiên bản ban đầu:
                  </label>
                  <input
                    type="text"
                    value={newVersion}
                    onChange={(e) => setNewVersion(e.target.value)}
                    placeholder="VD: v1.0"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-800 block text-xs">
                  Tóm tắt nội dung tài liệu:
                </label>
                <textarea
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Mô tả ngắn gọn phạm vi và mục đích áp dụng của tài liệu..."
                  className="w-full p-2.5 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-800 block text-xs">
                  Nội dung trích xuất cơ sở (Base Chunk text):
                </label>
                <textarea
                  rows={3}
                  value={newChunkText}
                  onChange={(e) => setNewChunkText(e.target.value)}
                  placeholder="Dán các đoạn văn bản chính sách để AI lập chỉ mục RAG..."
                  className="w-full p-2.5 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:outline-none font-mono text-[11px]"
                />
              </div>

              <div className="pt-2 border-t border-neutral-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-xl border border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  Lưu bản nháp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
