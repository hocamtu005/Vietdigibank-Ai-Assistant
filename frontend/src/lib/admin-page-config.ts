export interface AdminPageConfig {
  title: string;
  description: string;
}

export const ADMIN_PAGE_CONFIG: Record<string, AdminPageConfig> = {
  "/admin/dashboard": {
    title: "Tổng quan Vận hành & Giám sát",
    description: "Dữ liệu hệ thống theo quyền hạn của [User]",
  },
  "/admin/alerts": {
    title: "Quản lý Cảnh báo & Gian lận",
    description: "Xử lý các case cảnh báo và báo cáo từ khách hàng.",
  },
  "/admin/audit-log": {
    title: "Kiểm tra Hội thoại AI",
    description: "Giám sát chất lượng và tuân thủ của AI.",
  },
  "/admin/policy": {
    title: "Cấu hình Chính sách",
    description: "Quản lý các tham số AI và chính sách ngân hàng.",
  },
  "/admin/customers": {
    title: "Danh sách Khách hàng",
    description: "Tra cứu thông tin và lịch sử giao dịch.",
  },
  "/admin/handoff": {
    title: "Hàng đợi Hỗ trợ",
    description: "Xử lý các yêu cầu chuyển sang nhân viên.",
  },
  "/admin/knowledge-base": {
    title: "Quản lý Tri thức RAG",
    description: "Quản lý tài liệu tri thức cho AI.",
  },
  "/admin/loan-review": {
    title: "Xem lại Đề xuất Vay",
    description: "Rà soát các kết quả tư vấn vay của AI.",
  },
};
