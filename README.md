# VietDigiBank - AI Financial Assistant

" Lưu ý: Dự án vẫn đang trong giai đoạn phát triển và sẽ còn update sau đó nữa. Đang tối ưu trên giao diện Mobile "

 "VietDigiBank (Ngân hàng giả định)"

## 1. Giới thiệu dự án

**VietDigiBank - AI Financial Assistant** là hệ thống trợ lý tài chính thông minh dành cho ngân hàng số, giúp khách hàng cá nhân theo dõi số dư, phân tích chi tiêu theo danh mục, nhận cảnh báo giao dịch bất thường/gian lận, dự đoán dòng tiền 30 ngày tới và nhận tư vấn tài chính (vay vốn, tiết kiệm, chính sách sản phẩm) một cách an toàn, minh bạch.

Hệ thống đồng thời cung cấp **Admin Portal** chuyên biệt cho các bộ phận Vận hành (`ops`), Tuân thủ (`compliance`) và Quản trị Hệ thống (`system_admin`) để xử lý cảnh báo, kiểm toán hội thoại AI, quản lý hàng đợi chuyển tiếp (`handoff`) và cấu hình tham số chính sách.

### Công nghệ sử dụng (Tech Stack)
- **Frontend:** Next.js 16 (`App Router`), React 19, TypeScript, Tailwind CSS, Recharts, Phosphor Icons
- **Backend API:** Python 3.11, FastAPI, SQLAlchemy 2.0 (Async), Alembic, JWT Authentication & RBAC
- **AI Service:** FastAPI, Google Gemini / OpenAI (`llm_adapter.py`), Sentence-Transformers (`all-MiniLM-L6-v2`), Guardrails, Facebook Prophet (dự đoán dòng tiền)
- **Background Worker:** Python, APScheduler (quét bất thường Z-score / giao dịch đêm & cảnh báo ngân sách)
- **Cơ sở dữ liệu & Bộ nhớ đệm:** PostgreSQL 16 + `pgvector` (Vector Search cho RAG), Redis
- **Hạ tầng:** Docker & Docker Compose

---

## 2. Kiến trúc hệ thống

### Sơ đồ luồng tổng quan

```mermaid
flowchart LR
    User["Khách hàng / Nhân viên Ngân hàng"] --> Frontend["Frontend (Next.js 16 - :3000)"]
    Frontend -->|"REST API + JWT"| Backend["Backend API (FastAPI - :8000)"]
    Frontend -->|"Chat / Forecast API"| AIService["AI Service (FastAPI - :8001)"]
    AIService -->|"Tool Calling / Audit Log / KB Search"| Backend
    AIService -->|"LLM API"| LLM["Gemini / OpenAI (hoặc Mock Fallback)"]
    AIService -->|"pgvector / SQL"| DB[("PostgreSQL + pgvector (:5432)")]
    Backend -->|"SQLAlchemy Async"| DB
    Backend -->|"Cache"| Redis[("Redis (:6379)")]
    Worker["Background Worker (APScheduler)"] -->|"Quét giao dịch & Ngân sách -> Alerts"| DB
```

### Danh sách các service trong Docker Compose

| Service | Container | Cổng | Vai trò chính |
| :--- | :--- | :--- | :--- |
| `frontend` | `vietdigibank_frontend` | `3000` | Giao diện người dùng Customer Portal & Admin Portal (Next.js 16) |
| `backend` | `vietdigibank_backend` | `8000` | API xác thực JWT/RBAC, nghiệp vụ tài khoản, giao dịch, công cụ AI Tools & Knowledge Base |
| `ai-service` | `vietdigibank_ai_service` | `8001` | Xử lý Chat AI (`Intent Detection`, `Tool Calling`, `Guardrails`, `RAG`) & Dự đoán dòng tiền (`Prophet`) |
| `worker` | `vietdigibank_worker` | — | Tác vụ chạy nền `APScheduler`: phát hiện giao dịch bất thường (5 phút/lần) & kiểm tra ngân sách (hàng ngày) |
| `db` | `vietdigibank_db` | `5432` | Cơ sở dữ liệu PostgreSQL 16 tích hợp extension `pgvector` lưu dữ liệu giao dịch & vector tri thức |
| `redis` | `vietdigibank_redis` | `6379` | Lưu cache & hàng đợi hỗ trợ Backend |

---

## 3. Hướng dẫn cài đặt

### Yêu cầu hệ thống
- **Docker Desktop** (hỗ trợ `docker compose`)
- **Node.js 20+** (nếu chạy hoặc kiểm thử Frontend trực tiếp trên máy)
- *(Tùy chọn)* Khóa API `GEMINI_API_KEY` hoặc `OPENAI_API_KEY` nếu muốn AI Service dùng LLM thật thay cho chế độ `mock-llm-v1` mặc định.

### Các bước khởi chạy

1. **Clone repository và di chuyển vào thư mục dự án:**
   ```bash
   git clone <repository-url>
   cd vietdigibank-ai-assistant
   ```

2. **(Tùy chọn) Cấu hình biến môi trường LLM:**
   Thiết lập biến môi trường `GEMINI_API_KEY` hoặc `OPENAI_API_KEY` trước khi chạy Docker Compose nếu muốn kết nối LLM thực tế.

3. **Khởi động toàn bộ hệ thống bằng Docker Compose:**
   ```bash
   docker compose up -d --build
   ```

4. **Truy cập các dịch vụ:**
   - **Frontend (Web App):** http://localhost:3000
   - **Backend API (Swagger Docs):** http://localhost:8000/docs
   - **AI Service (Swagger Docs):** http://localhost:8001/docs

### Tài khoản mẫu (Seed Data để kiểm thử)

| Nhóm người dùng | Username | Mật khẩu | Role |
| :--- | :--- | :--- | :--- |
| Customer 1 (Nguyễn Minh Anh) | `customer` | `123456` | `customer` |
| Customer 2 (Trần Văn Bình) | `customer2` | `123456` | `customer` |
| Bank Ops (Lê Thị Ops) | `ops` | `123456` | `ops` |
| Compliance (Phạm Văn Compliance) | `compliance` | `123456` | `compliance` |
| System Admin (Hoàng Thị System Admin) | `admin` | `123456` | `system_admin` |
| Super Admin (Nguyễn Văn Super) | `superadmin` | `123456` | `ops,compliance,system_admin` |

---

## 4. Danh sách tính năng đã hoàn thiện

### Customer Portal (`/`)
- **Dashboard (`/dashboard`):** Tổng quan số dư tài khoản thanh toán/tiết kiệm, biến động thu chi và giao dịch gần nhất.
- **Chat AI (`/chat`):** Trợ lý AI hỗ trợ hỏi đáp số dư, chi tiêu, tư vấn vay (DTI), hỏi đáp chính sách/lãi suất qua RAG, nút **Chuyển sang nhân viên** (tạo ticket Handoff FR-15) và đánh giá **CSAT** (Hữu ích / Không hữu ích kèm tự động gắn cờ Compliance FR-16).
- **Spending Analysis (`/spending`):** Phân tích cơ cấu chi tiêu theo danh mục và biểu đồ trực quan từ API Backend.
- **Alerts (`/alerts`):** Theo dõi các cảnh báo giao dịch bất thường, cảnh báo ngân sách vượt 80%/100%.
- **Savings (`/savings`):** Quản lý và tạo mới mục tiêu tiết kiệm cá nhân.
- **Loan Advisory (`/loan`):** Công cụ ước tính khoản vay, lãi suất tham khảo, lịch trả nợ và kiểm tra tỷ lệ DTI (ngưỡng an toàn $\le 50\%$).
- **Forecast (`/forecast`):** Dự đoán dòng tiền 30 ngày tới bằng Prophet kèm vùng khoảng tin cậy (90% / 95%) và phân tích chi tiêu theo danh mục.
- **Settings (`/settings`):** Thiết lập và quản lý thông tin tài khoản khách hàng.

### Admin Portal (`/admin`)
- **Dashboard (`/admin/dashboard`):** Thống kê vận hành, cảnh báo rủi ro và giám sát hệ thống AI.
- **Alert Management (`/admin/alerts`):** Tiếp nhận, phân loại và xử lý các cảnh báo gian lận/bất thường.
- **Chat Audit Log (`/admin/audit-log`):** Kiểm toán lịch sử hội thoại AI, xem câu trả lời bị gắn cờ Guardrails/CSAT và ghi chú phê duyệt của Compliance.
- **Policy Configuration (`/admin/policy`):** Xem và đề xuất thay đổi các tham số chính sách hệ thống (phân quyền chỉ `system_admin`).
- **Customer List (`/admin/customers`):** Tra cứu danh sách hồ sơ khách hàng.
- **Handoff Queue (`/admin/handoff`):** Quản lý hàng đợi yêu cầu chuyển tiếp từ khách hàng cần nhân viên hỗ trợ.
- **Knowledge Base (`/admin/knowledge-base`):** Quản lý kho tài liệu tri thức phục vụ RAG.

### Backend (`backend/`)
- **Auth & RBAC:** Đăng nhập JWT (`POST /api/v1/auth/login`), xác thực bắt buộc cho các endpoint tài khoản, giao dịch và kiểm tra phân quyền theo vai trò (`customer`, `ops`, `compliance`, `system_admin`).
- **Tools API (`/api/v1/tools/*`):**
  - Tài khoản & Giao dịch: `GET /balance`, `GET /transactions`, `GET /spending-summary`
  - Cảnh báo & Tiết kiệm & Vay: `GET /alerts`, `GET/POST /savings-goals`, `POST /loan-advice`
  - Quản trị & Tuân thủ: `GET/POST/PATCH /audit-log`, `GET/POST /policy-config`
  - Hỗ trợ & Tri thức: `POST /handoff`, `POST /csat`, `GET/POST /knowledge-base`, `POST /knowledge-base/search`
- **Database Migration (Alembic):** Hỗ trợ bảng `knowledge_documents` (`pgvector` `VECTOR(384)`) và bảng `alerts`.

### AI Service (`ai-service/`)
- **Intent Detection & Tool Calling:** Tự động phân loại ý định (`balance`, `transactions`, `loan_advice`, `product_info`) để gọi API Backend hoặc RAG tương ứng.
- **Guardrails (`guardrails.py`):**
  - Che thông tin nhạy cảm (`mask_pii`: SĐT, số tài khoản, CCCD) trước khi gửi tới LLM.
  - Chặn yêu cầu ngoài phạm vi (`detect_out_of_scope`: chuyển tiền, chứng khoán, ngoại tệ) nhưng vẫn cho phép hỏi đáp biểu phí/hạn mức.
  - Đối chiếu số liệu đầu ra (`check_output_safety`) với dữ liệu thực tế từ Tool và chặn cam kết lợi nhuận/phê duyệt.
- **RAG (`pgvector` + `all-MiniLM-L6-v2`):** Truy xuất Top 3 đoạn tài liệu `published` khớp ngữ nghĩa nhất để trả lời câu hỏi về lãi suất, điều khoản, phí, hạn mức.
- **Forecast (`forecast.py`):** Endpoint `GET /ai/forecast` sử dụng `Prophet` dự báo số dư 30 ngày kèm khoảng tin cậy.

### Background Worker (`worker/`)
- **Job 1 (`scan_new_transactions_job` - mỗi 5 phút):** Quét giao dịch mới, phát hiện giao dịch có `Z-score > 3` hoặc phát sinh trong khung giờ đêm `0h–5h`, gắn cờ `is_suspicious` và lưu cảnh báo vào bảng `alerts` (chống trùng theo `dedup_key`).
- **Job 2 (`check_daily_budgets_job` - hàng ngày lúc 08:00):** Kiểm tra tổng chi tiêu trong tháng so với hạn mức ngân sách và tạo cảnh báo khi vượt ngưỡng `80%` hoặc `100%`.

---

## 5. Hướng dẫn Test

### Kiểm tra thủ công qua giao diện & Swagger
1. **Đăng nhập & Phân quyền:**
   - Truy cập `http://localhost:3000/login`, đăng nhập với `customer` / `123456` -> xác nhận truy cập được `/dashboard`, `/spending`, `/forecast`, `/alerts`; nếu truy cập `/admin/policy` sẽ bị chặn `403`.
   - Đăng nhập với `admin` / `123456` -> xác nhận truy cập `/admin/policy`, xem bảng tham số và thử gửi yêu cầu chỉnh sửa chính sách.
2. **Chat AI, Guardrails, RAG, Handoff & CSAT (`/chat`):**
   - Hỏi *"Số dư tài khoản của tôi?"*, *"Chi tiêu tháng này thế nào?"*, *"Tôi muốn vay 200 triệu trong 36 tháng"* để kiểm tra Tool Calling.
   - Hỏi *"Lãi suất tiết kiệm 12 tháng là bao nhiêu?"* hoặc *"Phí chuyển khoản Napas 24/7?"* để kiểm tra luồng RAG.
   - Hỏi *"Chuyển tiền giúp tôi 5 triệu"* để kiểm tra Guardrails chặn ngoài phạm vi.
   - Bấm **Hữu ích / Không hữu ích** (CSAT) và **Chuyển sang nhân viên** (Handoff), sau đó đăng nhập bằng `compliance` / `123456` kiểm tra trên `/admin/audit-log`.
3. **Dự đoán dòng tiền (`/forecast`):**
   - Kiểm tra biểu đồ đường 30 ngày kèm vùng bóng mờ khoảng tin cậy, thử chuyển đổi mức tin cậy `90%` / `95%`, hoặc gọi trực tiếp `GET http://localhost:8001/ai/forecast?user_id=customer`.
4. **Background Worker & Cảnh báo:**
   - Chạy thử 1 chu kỳ worker ngay lập tức (khi database đang chạy):
     ```bash
     docker compose exec worker python -u main.py --run-once
     ```
   - Kiểm tra kết quả cảnh báo hiển thị tại `GET http://localhost:8000/api/v1/tools/alerts` hoặc trang `/alerts`.

### Chạy kiểm tra tự động / tĩnh (Static & Build Checks)
- **Frontend (TypeScript & ESLint):**
  ```bash
  cd frontend
  npx tsc --noEmit
  npm run lint
  ```
- **Backend (Kiểm tra cú pháp Python & Alembic SQL Migration):**
  ```bash
  cd backend
  uv run alembic upgrade head --sql
  python -m py_compile app/main.py app/api/v1/tools.py app/models/knowledge.py app/models/alert.py seed.py
  ```
<img width="1905" height="862" alt="Screenshot 2026-12-06 151046" src="https://github.com/user-attachments/assets/a09c5f0c-a103-4828-b875-3206bc7ef518" />
<img width="1901" height="866" alt="Screenshot 2026-12-06 151107" src="https://github.com/user-attachments/assets/7ee285a8-b847-44bf-8e7a-0ab3bd3c6bdd" />
<img width="1901" height="865" alt="Screenshot 2026-12-06 151133" src="https://github.com/user-attachments/assets/4e24ebf1-e905-4375-98a0-b853a390d961" />
