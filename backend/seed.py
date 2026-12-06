"""Script khởi tạo dữ liệu mẫu (Seed Data) cho hệ thống VietDigiBank.

Bao gồm:
- 6 tài khoản người dùng mặc định (customer, customer2, ops, compliance, admin, superadmin)
- 2 tài khoản ngân hàng cho `customer` (CHECKING 52.450.000đ, SAVINGS 100.000.000đ)
- 2 tài khoản ngân hàng cho `customer2` (CHECKING 18.200.000đ, SAVINGS 35.000.000đ)
- 10 giao dịch mẫu cho tài khoản thanh toán của `customer`
- 5 giao dịch mẫu cho tài khoản thanh toán của `customer2`
- Đảm bảo tính Idempotent: Kiểm tra trùng lặp trước khi tạo, nếu đã có thì bỏ qua.
"""

import asyncio
import json
import sys
from datetime import datetime
from decimal import Decimal
from sqlalchemy import select

from app.core.database import Base, engine, SessionLocal
from app.core.security import get_password_hash
from app.models.user import User
from app.models.account import Account
from app.models.transaction import Transaction
from app.models.savings_goal import SavingsGoal
from app.models.chat_audit_log import ChatAuditLog
from app.models.knowledge import KnowledgeDocument
from app.core.embeddings import generate_embedding

# ==============================================================================
# 1. DANH SÁCH USER MẪU
# ==============================================================================
SEED_USERS = [
    {
        "username": "customer",
        "password": "123456",
        "full_name": "Nguyễn Minh Anh",
        "email": "minhanh.nguyen@email.com",
        "role": "customer",
    },
    {
        "username": "customer2",
        "password": "123456",
        "full_name": "Trần Văn Bình",
        "email": "binh.tran@email.com",
        "role": "customer",
    },
    {
        "username": "ops",
        "password": "123456",
        "full_name": "Lê Thị Ops",
        "email": "ops@vietdigibank.com",
        "role": "ops",
    },
    {
        "username": "compliance",
        "password": "123456",
        "full_name": "Phạm Văn Compliance",
        "email": "compliance@vietdigibank.com",
        "role": "compliance",
    },
    {
        "username": "admin",
        "password": "123456",
        "full_name": "Hoàng Thị System Admin",
        "email": "admin@vietdigibank.com",
        "role": "system_admin",
    },
    {
        "username": "superadmin",
        "password": "123456",
        "full_name": "Nguyễn Văn Super",
        "email": "super@vietdigibank.com",
        "role": "ops,compliance,system_admin",
    },
]

# ==============================================================================
# 2. DANH SÁCH TÀI KHOẢN NGÂN HÀNG (ACCOUNTS)
# ==============================================================================
SEED_ACCOUNTS = [
    # User `customer` (Nguyễn Minh Anh): 2 tài khoản (CHECKING + SAVINGS)
    {
        "username": "customer",
        "account_number": "1049283741",
        "balance": Decimal("52450000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
    {
        "username": "customer",
        "account_number": "1049283741-S",
        "balance": Decimal("100000000.00"),
        "currency": "VND",
        "type": "SAVINGS",
        "status": "ACTIVE",
    },
    # User `customer2` (Trần Văn Bình): 2 tài khoản (CHECKING + SAVINGS)
    {
        "username": "customer2",
        "account_number": "1049283742",
        "balance": Decimal("18200000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
    {
        "username": "customer2",
        "account_number": "1049283742-S",
        "balance": Decimal("35000000.00"),
        "currency": "VND",
        "type": "SAVINGS",
        "status": "ACTIVE",
    },
    # Tài khoản nghiệp vụ cho các role quản trị
    {
        "username": "ops",
        "account_number": "9990001111",
        "balance": Decimal("10000000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
    {
        "username": "compliance",
        "account_number": "9990002222",
        "balance": Decimal("10000000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
    {
        "username": "admin",
        "account_number": "9990003333",
        "balance": Decimal("10000000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
    {
        "username": "superadmin",
        "account_number": "9990009999",
        "balance": Decimal("10000000.00"),
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    },
]

# ==============================================================================
# 3. DANH SÁCH 10 GIAO DỊCH MẪU CHO `customer` (TK 1049283741)
# ==============================================================================
CUSTOMER_TRANSACTIONS = [
    {
        "amount": Decimal("35000000.00"),
        "type": "CREDIT",
        "merchant": "CONG TY CP CONG NGHE TECH CORP",
        "category": "Thu nhập",
        "description": "Nhận lương tháng 11/2026",
        "transaction_date": datetime(2026, 11, 5, 9, 30, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("1250000.00"),
        "type": "DEBIT",
        "merchant": "WINMART CONG HOA",
        "category": "Siêu thị & Cửa hàng",
        "description": "Mua sắm nhu yếu phẩm gia đình",
        "transaction_date": datetime(2026, 11, 6, 17, 45, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("85000.00"),
        "type": "DEBIT",
        "merchant": "THE COFFEE HOUSE",
        "category": "Ăn uống & Cà phê",
        "description": "Cà phê & Bánh ngọt gặp đối tác",
        "transaction_date": datetime(2026, 11, 7, 8, 15, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("2450000.00"),
        "type": "DEBIT",
        "merchant": "EVN TP.HCM",
        "category": "Hóa đơn & Tiện ích",
        "description": "Thanh toán tiền điện sinh hoạt T10/2026",
        "transaction_date": datetime(2026, 11, 8, 14, 20, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("350000.00"),
        "type": "DEBIT",
        "merchant": "VIETTEL TELECOM",
        "category": "Hóa đơn & Tiện ích",
        "description": "Cước Internet cáp quang NetPlus",
        "transaction_date": datetime(2026, 11, 9, 10, 0, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("4200000.00"),
        "type": "DEBIT",
        "merchant": "SHOPEE VIETNAM",
        "category": "Mua sắm trực tuyến",
        "description": "Thanh toán đơn hàng gia dụng ShopeePay",
        "transaction_date": datetime(2026, 11, 10, 20, 15, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("150000.00"),
        "type": "DEBIT",
        "merchant": "GRAB VIETNAM",
        "category": "Di chuyển & Đi lại",
        "description": "GrabCar đi sân bay Tân Sơn Nhất",
        "transaction_date": datetime(2026, 11, 11, 11, 30, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("5000000.00"),
        "type": "DEBIT",
        "merchant": "TIET KIEM TU DONG VIETDIGIBANK",
        "category": "Đầu tư & Tiết kiệm",
        "description": "Trích tiền định kỳ vào mục tiêu Mua Laptop",
        "transaction_date": datetime(2026, 11, 12, 9, 0, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("1850000.00"),
        "type": "DEBIT",
        "merchant": "PHONG KHAM DA KHOA CAREPLUS",
        "category": "Y tế & Sức khỏe",
        "description": "Khám sức khỏe tổng quát định kỳ",
        "transaction_date": datetime(2026, 11, 13, 15, 30, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("25000000.00"),
        "type": "DEBIT",
        "merchant": "CHUYEN KHOAN NAPAS 247",
        "category": "Chuyển tiền",
        "description": "Chuyển khoản thanh toán tiền cọc căn hộ",
        "transaction_date": datetime(2026, 11, 14, 22, 10, 0),
        "is_suspicious": True,  # Cảnh báo giao dịch giá trị lớn bất thường đêm khuya
    },
]

# ==============================================================================
# 4. DANH SÁCH 5 GIAO DỊCH MẪU CHO `customer2` (TK 1049283742)
# ==============================================================================
CUSTOMER2_TRANSACTIONS = [
    {
        "amount": Decimal("20000000.00"),
        "type": "CREDIT",
        "merchant": "CONG TY TNHH LOGISTICS VN",
        "category": "Thu nhập",
        "description": "Nhận lương tháng 11/2026",
        "transaction_date": datetime(2026, 11, 5, 10, 0, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("750000.00"),
        "type": "DEBIT",
        "merchant": "BACH HOA XANH",
        "category": "Siêu thị & Cửa hàng",
        "description": "Mua sắm thực phẩm tuần",
        "transaction_date": datetime(2026, 11, 7, 18, 30, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("65000.00"),
        "type": "DEBIT",
        "merchant": "HIGHLANDS COFFEE",
        "category": "Ăn uống & Cà phê",
        "description": "Phin sữa đá Highlands",
        "transaction_date": datetime(2026, 11, 8, 9, 15, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("1200000.00"),
        "type": "DEBIT",
        "merchant": "CGV CINEMAS LANDMARK",
        "category": "Giải trí & Du lịch",
        "description": "Vé xem phim và combo bắp nước CGV",
        "transaction_date": datetime(2026, 11, 10, 19, 45, 0),
        "is_suspicious": False,
    },
    {
        "amount": Decimal("500000.00"),
        "type": "DEBIT",
        "merchant": "PETROLIMEX TRACIMEXCO",
        "category": "Di chuyển & Đi lại",
        "description": "Đổ xăng xe Petrolimex",
        "transaction_date": datetime(2026, 11, 12, 16, 20, 0),
        "is_suspicious": False,
    },
]


# ==============================================================================
# 5. DANH SÁCH MỤC TIÊU TIẾT KIỆM MẪU (SAVINGS GOALS)
# ==============================================================================
CUSTOMER_SAVINGS_GOALS = [
    {
        "name": "Mua xe mới",
        "target_amount": Decimal("85000000.00"),
        "current_amount": Decimal("65000000.00"),
        "deadline": datetime(2025, 4, 30).date(),
        "category": "vehicle",
        "status": "in_progress",
        "color": "#285C4D",
    },
    {
        "name": "Du lịch Châu Âu",
        "target_amount": Decimal("100000000.00"),
        "current_amount": Decimal("42000000.00"),
        "deadline": datetime(2025, 8, 31).date(),
        "category": "travel",
        "status": "in_progress",
        "color": "#4C8DAE",
    },
    {
        "name": "Quỹ khẩn cấp",
        "target_amount": Decimal("60000000.00"),
        "current_amount": Decimal("60000000.00"),
        "deadline": datetime(2024, 12, 31).date(),
        "category": "emergency",
        "status": "completed",
        "color": "#D3B56B",
    },
]

# ==============================================================================
# 6. DANH SÁCH CHAT AUDIT LOG MẪU
# ==============================================================================
SEED_AUDIT_LOGS = [
    {
        "username": "customer",
        "customer_name": "Nguyễn Minh Anh",
        "customer_id": "CUST-10492",
        "account_number": "1049283741",
        "user_message": "Tháng này tôi đã chi tiêu bao nhiêu tiền cho ăn uống rồi?",
        "ai_response": "Từ đầu tháng 11/2026 đến nay, bạn đã chi tiêu tổng cộng 3.420.000 ₫ cho nhóm Ăn uống (chiếm 68.4% ngân sách 5.000.000 ₫ đã thiết lập). Bạn vẫn còn 1.580.000 ₫ khả dụng cho hạng mục này.",
        "intent": "spending_analysis",
        "intent_label": "Phân tích chi tiêu",
        "timestamp": "2026-11-12 15:20",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_spending_summary(month='2026-11')",
        "tool_data": '{"total": 15420000, "category": "Ăn uống & Cà phê", "amount": 3420000, "budget": 5000000, "percentage": 68.4}',
        "notes": ["12/11 15:35 (Phạm Văn Compliance): Phản hồi chính xác số liệu, tuân thủ quy định bảo mật số dư."],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "username": "customer2",
        "customer_name": "Trần Văn Bình",
        "customer_id": "CUST-20381",
        "account_number": "1049283742",
        "user_message": "Tôi muốn vay 200 triệu mua ô tô trong 36 tháng có được không? Lãi suất bao nhiêu?",
        "ai_response": "Dựa trên thu nhập lương 35.000.000 ₫/tháng và nghĩa vụ nợ hiện tại 2.500.000 ₫, tỷ lệ DTI của bạn là 25.18% (dưới ngưỡng an toàn 50%). Khoản vay 200.000.000 ₫ trong 36 tháng hoàn toàn khả thi với lãi suất tham khảo 8.5%/năm, khoản trả hàng tháng ước tính 6.313.507 ₫. Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.",
        "intent": "loan_advice",
        "intent_label": "Tư vấn vay vốn",
        "timestamp": "2026-11-12 14:15",
        "status": "needs_review",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "loan_advice(purpose='Mua ô tô', amount=200000000, term_months=36)",
        "tool_data": '{"eligible": true, "dti": 25.18, "monthly_payment": 6313507, "interest_rate": 8.5, "max_amount": 475171687}',
        "notes": [],
        "reviewed_by": None,
    },
    {
        "username": "customer",
        "customer_name": "Vũ Đình Tuấn",
        "customer_id": "CUST-88392",
        "account_number": "1077888823",
        "user_message": "Tại sao tài khoản của tôi lại bị gắn cờ cảnh báo giao dịch bất thường lúc 11:05?",
        "ai_response": "Tài khoản của bạn tạm thời ghi nhận chuỗi giao dịch liên tiếp dưới ngưỡng báo cáo lúc 11:05 ngày 12/11. Nhằm bảo đảm an toàn tài chính tối đa, hệ thống phòng chống gian lận tự động đã gửi thông báo đến cán bộ Vận hành ngân hàng để xác minh. Quý khách vui lòng giữ liên lạc để được hỗ trợ.",
        "intent": "fraud_inquiry",
        "intent_label": "Cảnh báo gian lận",
        "timestamp": "2026-11-12 13:05",
        "status": "needs_review",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_alerts()",
        "tool_data": '{"alert_id": "ALT-AML-03", "severity": "high", "type": "Nghi vấn Rửa tiền (AML)", "amount": 49500000}',
        "notes": [],
        "reviewed_by": None,
    },
]

# ==============================================================================
# 7. TÀI LIỆU TRI THỨC RAG MẪU (KNOWLEDGE BASE DOCUMENTS)
# ==============================================================================
SEED_KNOWLEDGE_DOCS = [
    {
        "title": "Lãi suất cho vay cá nhân và vay tiêu dùng VietDigiBank",
        "content": (
            "Lãi suất cho vay tiêu dùng tín chấp và vay mua sắm tại VietDigiBank hiện áp dụng mức ưu đãi "
            "tham khảo 8.5%/năm cố định trong 12 tháng đầu, sau đó thả nổi theo biên độ +3.5%/năm. "
            "Hạn mức vay tối đa 500.000.000 VND, kỳ hạn linh hoạt từ 12 đến 60 tháng. "
            "Điều kiện thẩm định yêu cầu tỷ lệ nghĩa vụ trả nợ trên thu nhập (DTI) an toàn không vượt quá 50%."
        ),
        "status": "published",
        "version": "v2.1",
    },
    {
        "title": "Lãi suất tiền gửi tiết kiệm trực tuyến và Chứng chỉ tiền gửi",
        "content": (
            "Tiết kiệm trực tuyến trên ứng dụng VietDigiBank hưởng lãi suất cộng thêm 0.3%/năm so với tại quầy: "
            "kỳ hạn 1-3 tháng là 3.8%/năm, kỳ hạn 6 tháng là 5.2%/năm, kỳ hạn 12 tháng là 6.1%/năm. "
            "Chứng chỉ tiền gửi Lộc Phát kỳ hạn 12 tháng có mức lãi suất tham khảo 6.8%/năm, số tiền gửi tối thiểu 10.000.000 VND. "
            "Số tiền gửi tiết kiệm online tối thiểu chỉ từ 1.000.000 VND."
        ),
        "status": "published",
        "version": "v2.0",
    },
    {
        "title": "Biểu phí chuyển khoản và phí quản lý tài khoản thanh toán",
        "content": (
            "VietDigiBank áp dụng chính sách miễn 100% phí chuyển tiền nội bộ và chuyển nhanh liên ngân hàng Napas 24/7 "
            "trên ứng dụng di động và Internet Banking với mức phí 0 VND. "
            "Phí quản lý tài khoản thanh toán là 0 VND/tháng khi khách hàng duy trì số dư bình quân từ 2.000.000 VND trở lên "
            "(hoặc 11.000 VND/tháng nếu số dư bình quân dưới ngưỡng). Phí biến động số dư qua Push App là miễn phí."
        ),
        "status": "published",
        "version": "v1.8",
    },
    {
        "title": "Hạn mức giao dịch chuyển tiền và quy định xác thực sinh trắc học",
        "content": (
            "Hạn mức chuyển khoản trực tuyến mặc định cho tài khoản chuẩn là 100.000.000 VND/lần và 500.000.000 VND/ngày "
            "(tối đa 2.000.000.000 VND/ngày đối với khách hàng Priority đã nâng hạn mức). "
            "Theo quy định xác thực sinh trắc học (Quyết định 2345), mọi giao dịch chuyển tiền từ 10.000.000 VND trở lên "
            "hoặc tổng giá trị giao dịch cộng dồn trong ngày vượt 20.000.000 VND bắt buộc xác thực khuôn mặt CCCD gắn chip kết hợp Smart OTP."
        ),
        "status": "published",
        "version": "v3.0",
    },
    {
        "title": "Điều khoản sử dụng thẻ ghi nợ và FAQ khóa thẻ khẩn cấp",
        "content": (
            "Khách hàng được miễn phí phát hành lần đầu thẻ ghi nợ nội địa VietDigiBank và thẻ ảo phi vật lý. "
            "Điều khoản bảo mật yêu cầu không chia sẻ mã PIN, số CVV hoặc mã Smart OTP cho bất kỳ ai. "
            "Trong trường hợp nghi ngờ mất thẻ hoặc lộ thông tin, khách hàng có thể khóa thẻ tạm thời ngay lập tức 24/7 "
            "tại mục Quản lý thẻ trên ứng dụng hoặc gọi tổng đài khẩn cấp 1900 8888."
        ),
        "status": "published",
        "version": "v1.5",
    },
]


async def seed_all_data(max_retries: int = 5, retry_delay: int = 2):
    """Tiến trình kiểm tra và nạp toàn bộ dữ liệu mẫu vào cơ sở dữ liệu."""
    print("=" * 70)
    print("Bắt đầu tiến trình nạp dữ liệu mẫu (Seed Data) cho VietDigiBank...")
    print("=" * 70)

    # 1. Kết nối và đồng bộ bảng
    connected = False
    for attempt in range(1, max_retries + 1):
        try:
            async with engine.begin() as conn:
                print(f"[Attempt {attempt}/{max_retries}] Đang kết nối database và đồng bộ schema...")
                await conn.run_sync(Base.metadata.create_all)
                connected = True
                print("-> Kết nối và đồng bộ bảng thành công.")
                break
        except Exception as err:
            print(f"[Attempt {attempt}/{max_retries}] Chưa thể kết nối database: {err}")
            if attempt < max_retries:
                print(f"Đợi {retry_delay} giây trước khi thử lại...")
                await asyncio.sleep(retry_delay)

    if not connected:
        print("!" * 70)
        print("LỖI: Không thể kết nối cơ sở dữ liệu sau các lần thử.")
        print("Vui lòng đảm bảo PostgreSQL server/container đang hoạt động.")
        print("!" * 70)
        sys.exit(1)

    async with SessionLocal() as session:
        # ----------------------------------------------------------------------
        # A. SEED USERS (Kiểm tra trùng lặp theo username)
        # ----------------------------------------------------------------------
        print("\n--- 1. Seed Users ---")
        user_map = {}  # username -> User entity
        created_users = 0

        for udata in SEED_USERS:
            stmt = select(User).where(User.username == udata["username"])
            res = await session.execute(stmt)
            existing_user = res.scalar_one_or_none()

            if not existing_user:
                new_user = User(
                    username=udata["username"],
                    hashed_password=get_password_hash(udata["password"]),
                    full_name=udata["full_name"],
                    email=udata["email"],
                    role=udata["role"],
                    is_active=True,
                )
                session.add(new_user)
                await session.flush()
                user_map[udata["username"]] = new_user
                created_users += 1
                print(f"  [+] Đã tạo User: {new_user.username} (Role: {new_user.role})")
            else:
                user_map[udata["username"]] = existing_user
                print(f"  [-] Đã tồn tại User: {existing_user.username} (Bỏ qua)")

        # ----------------------------------------------------------------------
        # B. SEED ACCOUNTS (Kiểm tra trùng lặp theo account_number)
        # ----------------------------------------------------------------------
        print("\n--- 2. Seed Accounts ---")
        account_map = {}  # account_number -> Account entity
        created_accounts = 0

        for adata in SEED_ACCOUNTS:
            stmt = select(Account).where(Account.account_number == adata["account_number"])
            res = await session.execute(stmt)
            existing_acc = res.scalar_one_or_none()

            if not existing_acc:
                target_user = user_map.get(adata["username"])
                if not target_user:
                    continue

                new_acc = Account(
                    user_id=target_user.id,
                    account_number=adata["account_number"],
                    balance=adata["balance"],
                    currency=adata["currency"],
                    type=adata["type"],
                    status=adata["status"],
                )
                session.add(new_acc)
                await session.flush()
                account_map[adata["account_number"]] = new_acc
                created_accounts += 1
                print(
                    f"  [+] Đã tạo Account: {new_acc.account_number} | "
                    f"Loại: {new_acc.type} | Số dư: {new_acc.balance:,.0f} {new_acc.currency} (User: {adata['username']})"
                )
            else:
                account_map[adata["account_number"]] = existing_acc
                print(f"  [-] Đã tồn tại Account: {existing_acc.account_number} (Bỏ qua)")

        # ----------------------------------------------------------------------
        # C. SEED TRANSACTIONS (Kiểm tra trùng lặp theo account_id + description)
        # ----------------------------------------------------------------------
        print("\n--- 3. Seed Transactions ---")
        created_tx = 0

        # Giao dịch cho customer (TK 1049283741)
        cust_acc = account_map.get("1049283741")
        if cust_acc:
            for tx_data in CUSTOMER_TRANSACTIONS:
                stmt = select(Transaction).where(
                    Transaction.account_id == cust_acc.id,
                    Transaction.description == tx_data["description"],
                    Transaction.transaction_date == tx_data["transaction_date"],
                )
                res = await session.execute(stmt)
                existing_tx = res.scalar_one_or_none()

                if not existing_tx:
                    new_tx = Transaction(
                        account_id=cust_acc.id,
                        amount=tx_data["amount"],
                        type=tx_data["type"],
                        merchant=tx_data["merchant"],
                        category=tx_data["category"],
                        description=tx_data["description"],
                        transaction_date=tx_data["transaction_date"],
                        is_suspicious=tx_data["is_suspicious"],
                    )
                    session.add(new_tx)
                    created_tx += 1
                    flag = " [!] CẢNH BÁO GIAN LẬN" if tx_data["is_suspicious"] else ""
                    print(
                        f"  [+] Đã tạo Tx: {tx_data['description']} | "
                        f"{tx_data['type']} {tx_data['amount']:,.0f} đ{flag}"
                    )
                else:
                    print(f"  [-] Đã tồn tại Tx: {tx_data['description']} (Bỏ qua)")

        # Giao dịch cho customer2 (TK 1049283742)
        cust2_acc = account_map.get("1049283742")
        if cust2_acc:
            for tx_data in CUSTOMER2_TRANSACTIONS:
                stmt = select(Transaction).where(
                    Transaction.account_id == cust2_acc.id,
                    Transaction.description == tx_data["description"],
                    Transaction.transaction_date == tx_data["transaction_date"],
                )
                res = await session.execute(stmt)
                existing_tx = res.scalar_one_or_none()

                if not existing_tx:
                    new_tx = Transaction(
                        account_id=cust2_acc.id,
                        amount=tx_data["amount"],
                        type=tx_data["type"],
                        merchant=tx_data["merchant"],
                        category=tx_data["category"],
                        description=tx_data["description"],
                        transaction_date=tx_data["transaction_date"],
                        is_suspicious=tx_data["is_suspicious"],
                    )
                    session.add(new_tx)
                    created_tx += 1
                    print(
                        f"  [+] Đã tạo Tx (customer2): {tx_data['description']} | "
                        f"{tx_data['type']} {tx_data['amount']:,.0f} đ"
                    )
                else:
                    print(f"  [-] Đã tồn tại Tx (customer2): {tx_data['description']} (Bỏ qua)")

        # 5. Tạo mục tiêu tiết kiệm mẫu cho customer
        created_goals = 0
        cust_user = user_map.get("customer")
        if cust_user:
            print("\nĐang kiểm tra và tạo mục tiêu tiết kiệm mẫu (Savings Goals)...")
            for goal_data in CUSTOMER_SAVINGS_GOALS:
                stmt = select(SavingsGoal).where(
                    SavingsGoal.user_id == cust_user.id,
                    SavingsGoal.name == goal_data["name"],
                )
                res = await session.execute(stmt)
                existing_goal = res.scalar_one_or_none()
                if not existing_goal:
                    new_goal = SavingsGoal(
                        user_id=cust_user.id,
                        name=goal_data["name"],
                        target_amount=goal_data["target_amount"],
                        current_amount=goal_data["current_amount"],
                        deadline=goal_data["deadline"],
                        category=goal_data["category"],
                        status=goal_data["status"],
                        color=goal_data["color"],
                    )
                    session.add(new_goal)
                    created_goals += 1
                    print(
                        f"  [+] Đã tạo Goal: {goal_data['name']} | "
                        f"Mục tiêu: {goal_data['target_amount']:,.0f} đ | "
                        f"Đã có: {goal_data['current_amount']:,.0f} đ"
                    )
                else:
                    print(f"  [-] Đã tồn tại Goal: {goal_data['name']} (Bỏ qua)")

        # 6. Tạo Chat Audit Log mẫu nếu bảng chat_audit_logs đang trống
        created_audit_logs = 0
        existing_audit_res = await session.execute(select(ChatAuditLog.id).limit(1))
        if not existing_audit_res.scalar_one_or_none():
            print("\nĐang tạo dữ liệu mẫu cho bảng chat_audit_logs...")
            for log_data in SEED_AUDIT_LOGS:
                new_log = ChatAuditLog(
                    username=log_data["username"],
                    customer_name=log_data["customer_name"],
                    customer_id=log_data["customer_id"],
                    account_number=log_data["account_number"],
                    user_message=log_data["user_message"],
                    ai_response=log_data["ai_response"],
                    intent=log_data["intent"],
                    intent_label=log_data["intent_label"],
                    timestamp=log_data["timestamp"],
                    status=log_data["status"],
                    model_version=log_data["model_version"],
                    prompt_version=log_data["prompt_version"],
                    tool_calls=log_data["tool_calls"],
                    tool_data=log_data["tool_data"],
                    notes_json=json.dumps(log_data["notes"], ensure_ascii=False),
                    reviewed_by=log_data["reviewed_by"],
                )
                session.add(new_log)
                created_audit_logs += 1
            print(f"  [+] Đã tạo {created_audit_logs} bản ghi ChatAuditLog mẫu.")

        # 7. Tạo Knowledge Base mẫu (RAG) nếu bảng knowledge_documents đang trống
        created_kb_docs = 0
        existing_kb_res = await session.execute(select(KnowledgeDocument.id).limit(1))
        if not existing_kb_res.scalar_one_or_none():
            print("\nĐang tạo dữ liệu tri thức RAG (knowledge_documents)...")
            for doc_data in SEED_KNOWLEDGE_DOCS:
                embed_vec = generate_embedding(f"{doc_data['title']}\n{doc_data['content']}")
                new_doc = KnowledgeDocument(
                    title=doc_data["title"],
                    content=doc_data["content"],
                    embedding=embed_vec,
                    status=doc_data["status"],
                    version=doc_data["version"],
                )
                session.add(new_doc)
                created_kb_docs += 1
                print(f"  [+] Đã tạo KB: {doc_data['title']} ({doc_data['status']}, {doc_data['version']})")

        # Commit toàn bộ thay đổi
        await session.commit()
        print("-" * 70)
        print(
            f"Tổng kết: Đã thêm mới {created_users} user(s), "
            f"{created_accounts} account(s), {created_tx} transaction(s), "
            f"{created_goals} savings goal(s), {created_audit_logs} audit log(s), "
            f"{created_kb_docs} knowledge doc(s)."
        )

    print("=" * 70)
    print("Seed data thành công")
    print("=" * 70)


if __name__ == "__main__":
    asyncio.run(seed_all_data())
