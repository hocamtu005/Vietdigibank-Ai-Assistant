/**
 * API Client dành cho Frontend VietDigiBank.
 * Hỗ trợ chuyển đổi giữa Mock Data và API thật (FastAPI Backend).
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, "")}/api/v1`
    : "http://localhost:8000/api/v1";

export const AI_SERVICE_URL =
  process.env.NEXT_PUBLIC_AI_SERVICE_URL
    ? process.env.NEXT_PUBLIC_AI_SERVICE_URL.replace(/\/+$/, "")
    : "http://localhost:8001";

/**
 * Biến cờ kiểm tra chế độ mock data:
 * - true (mặc định): Sử dụng Mock data cục bộ.
 * - false: Gọi trực tiếp API Backend.
 */
export const isUseMock = (): boolean => {
  return process.env.NEXT_PUBLIC_USE_MOCK !== "false";
};

export const TOKEN_STORAGE_KEY = "vietdigibank_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function removeToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

// Kiểu dữ liệu phản hồi từ Backend
export interface LoginResponse {
  access_token: string;
  token_type: string;
  role: string;
  expires_in?: number;
  username: string;
  full_name: string;
  email: string;
}

export interface BalanceResponse {
  account_number: string;
  balance: number;
  currency: string;
  type?: string;
  status?: string;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
}

export interface SpendingSummaryResponse {
  total: number;
  categories: CategorySpending[];
  top3: CategorySpending[];
}

export interface AlertItem {
  id: number | string;
  amount: number;
  merchant?: string;
  transaction_date: string;
  is_suspicious: boolean;
  category?: string;
  description?: string;
  customer_name?: string;
  customer_id?: string;
  account_number?: string;
  severity?: "high" | "medium" | "low" | string;
  type?: string;
  status?: "new" | "processing" | "closed" | string;
  assignee?: string;
  notes?: string[];
}

export interface TransactionItem {
  id: number | string;
  account_id?: number | string;
  amount: number;
  type: string;
  merchant?: string;
  category?: string;
  description?: string;
  transaction_date: string;
  is_suspicious?: boolean;
}

export interface LoanAdviceRequest {
  purpose: string;
  amount: number;
  term_months: number;
}

export interface LoanAdviceResponse {
  eligible: boolean;
  status: string;
  purpose: string;
  requested_amount: number;
  term_months: number;
  monthly_income: number;
  current_debt: number;
  interest_rate: number;
  monthly_payment: number;
  total_monthly_debt: number;
  dti: number;
  recommended_amount?: number;
  max_amount?: number;
  message: string;
  reasons?: string[];
  suggestions?: string[];
  disclaimer: string;
}

export interface SavingsGoalItem {
  id: number | string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline?: string;
  category?: string;
  status?: string;
  color?: string;
}

export interface CreateSavingsGoalRequest {
  name: string;
  target_amount: number;
  deadline: string;
  current_amount?: number;
  category?: string;
  color?: string;
}

export interface AuditLogItem {
  id: number | string;
  customer_name: string;
  customer_id?: string;
  account_number?: string;
  user_message: string;
  ai_response: string;
  intent: string;
  intent_label?: string;
  timestamp: string;
  status: "needs_review" | "reviewed" | string;
  model_version: string;
  prompt_version: string;
  tool_calls?: string;
  tool_data?: string;
  notes?: string[];
  reviewed_by?: string;
}

export interface UpdateAuditLogRequest {
  status?: "needs_review" | "reviewed" | string;
  note?: string;
  reviewed_by?: string;
}

export interface PolicyParameterItem {
  id: number;
  parameter_key: string;
  name: string;
  current_value: string;
  unit?: string;
  status: "active" | "pending_approval" | string;
  version: string;
  description?: string;
  last_updated?: string;
  pending_value?: string | null;
  pending_reason?: string | null;
  submitted_by?: string | null;
}

export interface UpdatePolicyConfigRequest {
  parameter_key: string;
  new_value: string;
  reason: string;
}

export interface UpdatePolicyConfigResponse {
  message: string;
  status: string;
  parameter_key: string;
  new_value: string;
  reason: string;
  parameter?: PolicyParameterItem;
}

export interface ChatToolCall {
  tool: string;
  result?: unknown;
  error?: string;
}

export interface ChatApiResponse {
  reply: string;
  tool_calls: ChatToolCall[];
  guardrails_triggered: string[];
  model: string;
}

export type HandoffReason =
  | "customer_requested"
  | "ai_uncertain"
  | "out_of_scope"
  | "fraud_related";

export interface HandoffCreateRequest {
  reason?: HandoffReason | string;
  context?: string;
}

export interface HandoffResponse {
  request_id: string;
  status: string;
  reason: string;
  priority: string;
  estimated_response: string;
  message: string;
  created_at: string;
}

export interface CSATFeedbackRequest {
  message_id: string;
  score: number;
  comment?: string;
  user_message?: string;
  ai_response?: string;
}

export interface CSATFeedbackResponse {
  id: number;
  message_id: string;
  score: number;
  comment?: string | null;
  flagged_for_review: boolean;
  message: string;
  created_at: string;
}

export interface ForecastDataPoint {
  day_index: number;
  date: string;
  timeLabel: string;
  shortLabel: string;
  predicted: number;
  lower: number;
  upper: number;
  range: [number, number];
  note: string;
}

export interface CategoryForecastData {
  id: string;
  name: string;
  forecastAmount: number;
  lastMonthAmount: number;
  color: string;
  bgLight: string;
}

export interface CashflowForecastResponse {
  user_id: string;
  account_number: string;
  current_balance: number;
  projected_end_balance: number;
  net_difference: number;
  percent_change: number;
  confidence_level: number;
  horizon_days: number;
  model_used: string;
  data_source: string;
  transactions_analyzed: number;
  projected_income_30d: number;
  projected_expense_30d: number;
  ai_commentary: string;
  forecast: ForecastDataPoint[];
  category_forecast: CategoryForecastData[];
}

/**
 * Helper gọi HTTP request có tự động đính kèm JWT Bearer Token.
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const finalToken = token ?? getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (finalToken) {
    headers["Authorization"] = `Bearer ${finalToken}`;
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${cleanEndpoint}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorDetail = "Đã xảy ra lỗi khi kết nối tới máy chủ.";
    try {
      const errJson = await response.json();
      if (errJson && errJson.detail) {
        errorDetail =
          typeof errJson.detail === "string"
            ? errJson.detail
            : JSON.stringify(errJson.detail);
      }
    } catch {
      // ignore parse json error
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

/**
 * 1. Hàm đăng nhập vào hệ thống
 */
export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  return request<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

/**
 * 2. Hàm lấy số dư tài khoản người dùng
 */
export async function getBalance(token?: string): Promise<BalanceResponse> {
  return request<BalanceResponse>("/accounts/balance", { method: "GET" }, token);
}

/**
 * 3. Hàm lấy danh sách giao dịch
 */
export async function getTransactions(
  token?: string,
  params?: Record<string, string | number | undefined>
): Promise<TransactionItem[]> {
  let query = "";
  if (params) {
    const validParams = Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null
    );
    if (validParams.length > 0) {
      query = `?${new URLSearchParams(
        validParams.map(([k, v]) => [k, String(v)])
      ).toString()}`;
    }
  }
  return request<TransactionItem[]>(
    `/transactions${query}`,
    { method: "GET" },
    token
  );
}

/**
 * 4. Hàm phân tích chi tiêu theo tháng (FR-07)
 */
export async function getSpendingSummary(
  month?: string,
  token?: string
): Promise<SpendingSummaryResponse> {
  const query = month ? `?month=${encodeURIComponent(month)}` : "";
  return request<SpendingSummaryResponse>(
    `/tools/spending-summary${query}`,
    { method: "GET" },
    token
  );
}

/**
 * 5. Hàm lấy danh sách giao dịch cảnh báo bất thường / gian lận
 */
export async function getAlerts(token?: string): Promise<AlertItem[]> {
  return request<AlertItem[]>("/tools/alerts", { method: "GET" }, token);
}

/**
 * 6. Hàm tư vấn vay và đánh giá tỷ lệ DTI (POST /tools/loan-advice)
 */
export async function getLoanAdvice(
  data: LoanAdviceRequest,
  token?: string,
  raiseError: boolean = false
): Promise<LoanAdviceResponse> {
  const query = raiseError ? "?raise_error=true" : "?raise_error=false";
  return request<LoanAdviceResponse>(
    `/tools/loan-advice${query}`,
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
}

/**
 * 7. Hàm lấy danh sách mục tiêu tiết kiệm (GET /tools/savings-goals)
 */
export async function getSavingsGoals(
  token?: string
): Promise<SavingsGoalItem[]> {
  return request<SavingsGoalItem[]>("/tools/savings-goals", { method: "GET" }, token);
}

/**
 * 8. Hàm tạo mục tiêu tiết kiệm mới (POST /tools/savings-goals)
 */
export async function createSavingsGoal(
  data: CreateSavingsGoalRequest,
  token?: string
): Promise<SavingsGoalItem> {
  return request<SavingsGoalItem>(
    "/tools/savings-goals",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
}

/**
 * 9. Hàm lấy danh sách kiểm toán hội thoại AI (GET /tools/audit-log)
 */
export async function getAuditLog(token?: string): Promise<AuditLogItem[]> {
  return request<AuditLogItem[]>("/tools/audit-log", { method: "GET" }, token);
}

/**
 * 10. Hàm cập nhật trạng thái kiểm toán hội thoại AI (PATCH /tools/audit-log/{id})
 */
export async function updateAuditLog(
  id: number | string,
  data: UpdateAuditLogRequest,
  token?: string
): Promise<AuditLogItem> {
  return request<AuditLogItem>(
    `/tools/audit-log/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
    token
  );
}

/**
 * 11. Hàm lấy danh sách cấu hình chính sách hệ thống (GET /tools/policy-config)
 */
export async function getPolicyConfig(
  token?: string
): Promise<PolicyParameterItem[]> {
  return request<PolicyParameterItem[]>(
    "/tools/policy-config",
    { method: "GET" },
    token
  );
}

/**
 * 12. Hàm gửi yêu cầu thay đổi tham số chính sách (POST /tools/policy-config)
 */
export async function updatePolicyConfig(
  data: UpdatePolicyConfigRequest,
  token?: string
): Promise<UpdatePolicyConfigResponse> {
  return request<UpdatePolicyConfigResponse>(
    "/tools/policy-config",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
}

/**
 * 13. Hàm gửi tin nhắn tới AI Service (POST http://localhost:8001/ai/chat)
 */
export async function sendChatMessage(
  message: string,
  token?: string | null,
  userId?: string
): Promise<ChatApiResponse> {
  const finalToken = token ?? getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (finalToken) {
    headers["Authorization"] = `Bearer ${finalToken}`;
  }

  const response = await fetch(`${AI_SERVICE_URL}/ai/chat`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      message,
      user_id: userId,
      token: finalToken ?? undefined,
    }),
  });

  if (!response.ok) {
    let errorDetail = "Không thể kết nối tới AI Service.";
    try {
      const errJson = await response.json();
      if (errJson && errJson.detail) {
        errorDetail =
          typeof errJson.detail === "string"
            ? errJson.detail
            : JSON.stringify(errJson.detail);
      }
    } catch {
      // ignore parse json error
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

/**
 * 14. Hàm gửi yêu cầu chuyển tiếp sang nhân viên hỗ trợ (POST /tools/handoff)
 */
export async function createHandoff(
  data: HandoffCreateRequest = {},
  token?: string | null
): Promise<HandoffResponse> {
  return request<HandoffResponse>(
    "/tools/handoff",
    {
      method: "POST",
      body: JSON.stringify({
        reason: data.reason || "customer_requested",
        context:
          data.context ||
          "Khách hàng yêu cầu chuyển tiếp sang chuyên viên hỗ trợ từ Chat AI.",
      }),
    },
    token
  );
}

/**
 * 15. Hàm gửi đánh giá CSAT cho câu trả lời AI (POST /tools/csat)
 */
export async function submitCSAT(
  data: CSATFeedbackRequest,
  token?: string | null
): Promise<CSATFeedbackResponse> {
  return request<CSATFeedbackResponse>(
    "/tools/csat",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
}

/**
 * 16. Hàm lấy dự đoán dòng tiền 30 ngày tới từ AI Service (GET /ai/forecast)
 */
export async function getCashflowForecast(
  userId: string = "customer",
  confidence: number = 90,
  token?: string | null
): Promise<CashflowForecastResponse> {
  const finalToken = token ?? getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (finalToken) {
    headers["Authorization"] = `Bearer ${finalToken}`;
  }

  const params = new URLSearchParams({
    user_id: userId,
    confidence: String(confidence),
  });

  const response = await fetch(`${AI_SERVICE_URL}/ai/forecast?${params.toString()}`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    let errorDetail = "Không thể tải dữ liệu dự đoán dòng tiền từ AI Service.";
    try {
      const errJson = await response.json();
      if (errJson && errJson.detail) {
        errorDetail =
          typeof errJson.detail === "string"
            ? errJson.detail
            : JSON.stringify(errJson.detail);
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

export const apiClient = {
  login,
  getBalance,
  getTransactions,
  getSpendingSummary,
  getAlerts,
  getLoanAdvice,
  getSavingsGoals,
  createSavingsGoal,
  getAuditLog,
  updateAuditLog,
  getPolicyConfig,
  updatePolicyConfig,
  sendChatMessage,
  createHandoff,
  submitCSAT,
  getCashflowForecast,
  getToken,
  setToken,
  removeToken,
  isUseMock,
};

export default apiClient;
