from typing import List, Optional
from pydantic import BaseModel, Field


class CategorySpending(BaseModel):
    """Chi tiết chi tiêu cho từng danh mục."""

    category: str = Field(..., description="Tên danh mục chi tiêu")
    amount: float = Field(..., description="Tổng số tiền đã chi (VND)")
    percentage: float = Field(..., description="Tỷ trọng phần trăm so với tổng chi tiêu")


class SpendingSummaryResponse(BaseModel):
    """Tổng hợp phân tích chi tiêu theo tháng (FR-07)."""

    total: float = Field(..., description="Tổng số tiền chi tiêu trong tháng")
    categories: List[CategorySpending] = Field(
        default_factory=list, description="Danh sách chi tiêu theo danh mục sắp xếp giảm dần"
    )
    top3: List[CategorySpending] = Field(
        default_factory=list, description="Top 3 danh mục chi tiêu nhiều nhất"
    )


class AlertItem(BaseModel):
    """Chi tiết cảnh báo giao dịch bất thường / gian lận."""

    id: int
    amount: float
    merchant: Optional[str] = None
    transaction_date: str
    is_suspicious: bool = True
    category: Optional[str] = None
    description: Optional[str] = None
    customer_name: Optional[str] = "Nguyễn Minh Anh"
    customer_id: Optional[str] = "CUST-10492"
    account_number: Optional[str] = "1049283741"
    severity: Optional[str] = "high"
    type: Optional[str] = "Giao dịch bất thường"
    status: Optional[str] = "new"
    assignee: Optional[str] = "Chưa phân công"
    notes: Optional[List[str]] = Field(default_factory=list)


class TransactionToolItem(BaseModel):
    """Chi tiết giao dịch tài chính."""

    id: int
    amount: float
    type: str
    merchant: Optional[str] = None
    category: Optional[str] = None
    transaction_date: str
    is_suspicious: bool = False
    description: Optional[str] = None


class LoanAdviceRequest(BaseModel):
    """Dữ liệu yêu cầu tư vấn gói vay vốn."""

    purpose: str = Field(..., description="Mục đích vay (VD: Mua ô tô, Sửa nhà, Tiêu dùng)")
    amount: float = Field(..., gt=0, description="Số tiền muốn vay (VND)")
    term_months: int = Field(..., gt=0, le=360, description="Thời hạn vay tính theo tháng (1 - 360)")


class LoanAdviceResponse(BaseModel):
    """Kết quả tư vấn và thẩm định sơ bộ khoản vay dựa trên tỷ lệ DTI."""

    eligible: bool = Field(..., description="Trạng thái phê duyệt sơ bộ (True nếu DTI <= 50%)")
    status: str = Field(..., description="'approved' hoặc 'rejected'")
    purpose: str = Field(..., description="Mục đích vay")
    requested_amount: float = Field(..., description="Số tiền đề nghị vay (VND)")
    term_months: int = Field(..., description="Thời hạn vay (tháng)")
    monthly_income: float = Field(..., description="Thu nhập hàng tháng của người dùng (VND)")
    current_debt: float = Field(..., description="Nghĩa vụ nợ hiện tại hàng tháng (VND)")
    interest_rate: float = Field(8.5, description="Lãi suất tham khảo (%/năm)")
    monthly_payment: float = Field(..., description="Khoản trả hàng tháng mới (VND)")
    total_monthly_debt: float = Field(..., description="Tổng nghĩa vụ trả nợ hàng tháng (VND)")
    dti: float = Field(..., description="Tỷ lệ nợ trên thu nhập DTI (%)")
    recommended_amount: Optional[float] = Field(None, description="Số tiền đề xuất giải ngân (VND)")
    max_amount: Optional[float] = Field(None, description="Hạn mức vay tối đa có thể cấp theo DTI 50%")
    message: str = Field(..., description="Thông điệp đánh giá từ hệ thống")
    reasons: Optional[List[str]] = Field(default_factory=list, description="Danh sách lý do nếu không đạt chuẩn")
    suggestions: Optional[List[str]] = Field(default_factory=list, description="Gợi ý cải thiện hồ sơ")
    disclaimer: str = Field(
        "Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.",
        description="Tuyên bố miễn trừ trách nhiệm bắt buộc",
    )


class SavingsGoalItem(BaseModel):
    """Thông tin mục tiêu tiết kiệm tài chính."""

    id: int = Field(..., description="Mã định danh mục tiêu")
    name: str = Field(..., description="Tên mục tiêu tiết kiệm")
    target_amount: float = Field(..., description="Số tiền mục tiêu (VND)")
    current_amount: float = Field(0.0, description="Số tiền đã tiết kiệm được (VND)")
    deadline: Optional[str] = Field(None, description="Thời hạn hoàn thành (YYYY-MM-DD)")
    category: Optional[str] = Field("general", description="Danh mục mục tiêu")
    status: Optional[str] = Field("in_progress", description="Trạng thái: in_progress | completed")
    color: Optional[str] = Field("#285C4D", description="Mã màu đại diện")


class CreateSavingsGoalRequest(BaseModel):
    """Yêu cầu tạo mục tiêu tiết kiệm mới."""

    name: str = Field(..., min_length=1, max_length=255, description="Tên mục tiêu tiết kiệm")
    target_amount: float = Field(..., gt=0, description="Số tiền mục tiêu cần tiết kiệm (VND)")
    deadline: str = Field(..., description="Thời hạn hoàn thành định dạng YYYY-MM-DD (VD: 2026-12-31)")
    current_amount: Optional[float] = Field(0.0, ge=0, description="Số tiền ban đầu đã có (VND)")
    category: Optional[str] = Field("general", description="Danh mục (VD: vehicle, travel, emergency...)")
    color: Optional[str] = Field("#285C4D", description="Mã màu HEX hiển thị")


class AuditLogItemResponse(BaseModel):
    """Chi tiết hội thoại AI phục vụ kiểm toán tuân thủ (Chat Audit Log)."""

    id: int = Field(..., description="Mã định danh hội thoại")
    customer_name: str = Field(..., description="Tên khách hàng")
    customer_id: Optional[str] = Field("CUST-10492", description="Mã khách hàng")
    account_number: Optional[str] = Field("1049283741", description="Số tài khoản")
    user_message: str = Field(..., description="Câu hỏi hoặc yêu cầu của người dùng")
    ai_response: str = Field(..., description="Câu trả lời do Trợ lý AI sinh ra")
    intent: str = Field(..., description="Mã ý định (intent)")
    intent_label: Optional[str] = Field(None, description="Nhãn ý định hiển thị")
    timestamp: str = Field(..., description="Thời gian diễn ra hội thoại")
    status: str = Field("needs_review", description="Trạng thái: needs_review | reviewed")
    model_version: str = Field(..., description="Phiên bản mô hình AI sử dụng")
    prompt_version: str = Field(..., description="Phiên bản System Prompt")
    tool_calls: Optional[str] = Field(None, description="Tên công cụ (tools) được AI gọi")
    tool_data: Optional[str] = Field(None, description="Dữ liệu JSON trả về từ tool")
    guardrails_triggered: Optional[List[str]] = Field(
        default_factory=list, description="Danh sách Guardrails đã kích hoạt"
    )
    notes: Optional[List[str]] = Field(default_factory=list, description="Nhật ký đánh giá của cán bộ Compliance")
    reviewed_by: Optional[str] = Field(None, description="Cán bộ Compliance thẩm tra")


class CreateAuditLogRequest(BaseModel):
    """Dữ liệu ghi nhận nhật ký hội thoại AI sau mỗi lượt chat."""

    user_message: str = Field(..., description="Câu hỏi người dùng (đã che PII)")
    ai_response: str = Field(..., description="Câu trả lời của AI")
    intent: str = Field("general", description="Intent nhận diện")
    intent_label: Optional[str] = Field(None, description="Nhãn intent tiếng Việt")
    tool_calls: Optional[str] = Field(None, description="Danh sách tool đã gọi")
    tool_data: Optional[str] = Field(None, description="Dữ liệu trả về từ tool (JSON)")
    guardrails_triggered: Optional[List[str]] = Field(default_factory=list)
    model_version: str = Field("mock-llm-v1", description="Phiên bản model LLM")
    prompt_version: str = Field("system-prompt-customer-v3.2", description="Phiên bản prompt")
    status: str = Field("needs_review", description="Trạng thái kiểm duyệt")
    customer_name: Optional[str] = None
    customer_id: Optional[str] = None
    account_number: Optional[str] = None
    timestamp: Optional[str] = None


class UpdateAuditLogRequest(BaseModel):
    """Cập nhật trạng thái đánh giá hội thoại của Compliance."""

    status: Optional[str] = Field(None, description="'needs_review' hoặc 'reviewed'")
    note: Optional[str] = Field(None, description="Ghi chú đánh giá tuân thủ mới")
    reviewed_by: Optional[str] = Field(None, description="Tên người đánh giá")


class PolicyParameterItem(BaseModel):
    """Thông số cấu hình chính sách ngân hàng."""

    id: int = Field(..., description="Mã định danh tham số")
    parameter_key: str = Field(..., description="Mã khóa tham số (VD: max_dti)")
    name: str = Field(..., description="Tên tham số")
    current_value: str = Field(..., description="Giá trị hiện tại đang áp dụng")
    unit: Optional[str] = Field(None, description="Đơn vị tính")
    status: str = Field("active", description="Trạng thái: active (Đang hiệu lực) | pending_approval (Chờ duyệt)")
    version: str = Field("v1.0", description="Phiên bản chính sách")
    description: Optional[str] = Field(None, description="Mô tả ý nghĩa tham số")
    last_updated: Optional[str] = Field(None, description="Thời gian cập nhật gần nhất")
    pending_value: Optional[str] = Field(None, description="Giá trị mới đang chờ duyệt")
    pending_reason: Optional[str] = Field(None, description="Lý do thay đổi đang chờ duyệt")
    submitted_by: Optional[str] = Field(None, description="Người gửi yêu cầu thay đổi")


class UpdatePolicyConfigRequest(BaseModel):
    """Yêu cầu thay đổi tham số cấu hình chính sách."""

    parameter_key: str = Field(..., description="Mã khóa tham số cần thay đổi")
    new_value: str = Field(..., description="Giá trị mới đề xuất")
    reason: str = Field(..., min_length=1, description="Lý do thay đổi")


class UpdatePolicyConfigResponse(BaseModel):
    """Kết quả gửi yêu cầu thay đổi tham số chính sách."""

    message: str = Field(
        "Yêu cầu thay đổi đã được gửi đến Compliance để phê duyệt",
        description="Thông báo phản hồi",
    )
    status: str = Field("pending_approval", description="Trạng thái yêu cầu")
    parameter_key: str = Field(..., description="Mã khóa tham số")
    new_value: str = Field(..., description="Giá trị mới đề xuất")
    reason: str = Field(..., description="Lý do thay đổi")
    parameter: Optional[PolicyParameterItem] = None


class HandoffCreateRequest(BaseModel):
    """Yêu cầu chuyển tiếp cuộc hội thoại sang nhân viên hỗ trợ (FR-15)."""

    reason: str = Field(
        "customer_requested",
        description="Lý do: customer_requested | ai_uncertain | out_of_scope | fraud_related",
    )
    context: str = Field(
        "Khách hàng yêu cầu kết nối trực tiếp với chuyên viên tư vấn từ Chat AI.",
        description="Tóm tắt ngữ cảnh hội thoại",
    )


class HandoffResponse(BaseModel):
    """Phản hồi khi tạo ticket chuyển tiếp sang nhân viên thành công."""

    request_id: str = Field(..., description="Mã ticket yêu cầu hỗ trợ (VD: HND-8092)")
    status: str = Field("new", description="Trạng thái ticket")
    reason: str = Field(..., description="Lý do chuyển tiếp")
    priority: str = Field(..., description="Mức độ ưu tiên: urgent | high | medium | low")
    estimated_response: str = Field("15 phút", description="Thời gian phản hồi dự kiến")
    message: str = Field(..., description="Thông báo xác nhận gửi tới khách hàng")
    created_at: str = Field(..., description="Thời gian tạo ticket")


class CSATFeedbackRequest(BaseModel):
    """Dữ liệu đánh giá mức độ hài lòng CSAT cho phản hồi AI (FR-16)."""

    message_id: str = Field(..., min_length=1, description="Mã định danh tin nhắn AI")
    score: int = Field(..., ge=1, le=5, description="Điểm đánh giá từ 1 đến 5")
    comment: Optional[str] = Field(
        None, description="Lý do hoặc nhận xét (VD: 'Sai số liệu', 'Không hiểu', 'Khác')"
    )
    user_message: Optional[str] = Field(
        None, description="Câu hỏi của khách hàng (hỗ trợ gắn cờ vào Audit Log)"
    )
    ai_response: Optional[str] = Field(
        None, description="Nội dung câu trả lời AI được đánh giá"
    )


class CSATFeedbackResponse(BaseModel):
    """Phản hồi khi lưu đánh giá CSAT thành công."""

    id: int = Field(..., description="Mã định danh bản ghi đánh giá")
    message_id: str = Field(..., description="Mã tin nhắn đã đánh giá")
    score: int = Field(..., description="Điểm đánh giá (1-5)")
    comment: Optional[str] = Field(None, description="Ghi chú/Lý do kèm theo")
    flagged_for_review: bool = Field(
        False, description="True nếu tự động đẩy vào danh sách Cần review của Compliance"
    )
    message: str = Field(..., description="Thông báo xác nhận")
    created_at: str = Field(..., description="Thời gian ghi nhận")


class KnowledgeDocumentCreate(BaseModel):
    """Dữ liệu đầu vào khi upload/tạo mới tài liệu tri thức RAG."""

    title: str = Field(..., min_length=2, max_length=255, description="Tiêu đề tài liệu")
    content: str = Field(..., min_length=10, description="Nội dung chi tiết tài liệu")
    status: str = Field(
        default="draft",
        description="Trạng thái tài liệu: draft | published | retired",
    )
    version: str = Field(default="v1.0", max_length=50, description="Phiên bản tài liệu")


class KnowledgeDocumentResponse(BaseModel):
    """Thông tin chi tiết một tài liệu tri thức trong kho Knowledge Base."""

    id: int = Field(..., description="ID tài liệu")
    title: str = Field(..., description="Tiêu đề tài liệu")
    content: str = Field(..., description="Nội dung tài liệu")
    status: str = Field(..., description="Trạng thái: draft | published | retired")
    version: str = Field(..., description="Phiên bản tài liệu")
    embedding_dim: int = Field(default=384, description="Số chiều vector embedding")
    created_at: str = Field(..., description="Thời gian tạo (ISO-8601)")


class KnowledgeSearchRequest(BaseModel):
    """Payload tìm kiếm ngữ nghĩa trong Knowledge Base (RAG)."""

    query: str = Field(..., min_length=1, description="Câu hỏi / truy vấn tìm kiếm")
    embedding: Optional[List[float]] = Field(
        default=None, description="Vector embedding 384 chiều (tùy chọn)"
    )
    top_k: int = Field(default=3, ge=1, le=10, description="Số đoạn tài liệu trả về")


class KnowledgeSearchResult(BaseModel):
    """Kết quả tìm kiếm một tài liệu tri thức khớp nhất."""

    id: int = Field(..., description="ID tài liệu")
    title: str = Field(..., description="Tiêu đề tài liệu")
    content: str = Field(..., description="Nội dung tài liệu")
    version: str = Field(..., description="Phiên bản tài liệu")
    status: str = Field(..., description="Trạng thái tài liệu")
    similarity: float = Field(..., description="Độ tương đồng cosine (0..1)")






