import asyncio
import json
import math
import re
from datetime import datetime
from decimal import Decimal
from typing import List, Optional
from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.core.embeddings import EMBEDDING_DIM, cosine_similarity, generate_embedding
from app.core.security import decode_access_token
from app.models.user import User
from app.models.account import Account
from app.models.transaction import Transaction
from app.models.savings_goal import SavingsGoal
from app.models.chat_audit_log import ChatAuditLog
from app.models.handoff_request import HandoffRequest
from app.models.chat_feedback import ChatFeedback
from app.models.knowledge import KnowledgeDocument
from app.models.alert import Alert
from app.api.v1.auth import oauth2_scheme
from app.schemas.tools import (
    CategorySpending,
    SpendingSummaryResponse,
    AlertItem,
    TransactionToolItem,
    LoanAdviceRequest,
    LoanAdviceResponse,
    SavingsGoalItem,
    CreateSavingsGoalRequest,
    AuditLogItemResponse,
    CreateAuditLogRequest,
    UpdateAuditLogRequest,
    PolicyParameterItem,
    UpdatePolicyConfigRequest,
    UpdatePolicyConfigResponse,
    HandoffCreateRequest,
    HandoffResponse,
    CSATFeedbackRequest,
    CSATFeedbackResponse,
    KnowledgeDocumentCreate,
    KnowledgeDocumentResponse,
    KnowledgeSearchRequest,
    KnowledgeSearchResult,
)

router = APIRouter(prefix="/tools", tags=["Tools & Spending Analysis"])

# Regex kiểm tra định dạng tháng YYYY-MM
MONTH_REGEX = re.compile(r"^\d{4}-(0[1-9]|1[0-2])$")


async def get_authenticated_user_info(
    token: Optional[str] = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> dict:
    """Xác thực token JWT và trích xuất thông tin người dùng."""
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Yêu cầu Bearer Token để xác thực.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token không hợp lệ hoặc đã hết hạn.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    username = payload["sub"]
    user_id = payload.get("user_id")

    # Nếu token chưa có user_id, tra cứu từ database hoặc mock
    if not user_id:
        try:
            stmt = select(User.id).where(User.username == username)
            res = await db.execute(stmt)
            db_uid = res.scalar_one_or_none()
            if db_uid:
                user_id = db_uid
        except Exception:
            user_id = 1

    return {
        "username": username,
        "user_id": user_id or 1,
        "role": payload.get("role", "customer"),
    }


def parse_month_range(month_str: str) -> tuple[datetime, datetime]:
    """Chuyển đổi chuỗi YYYY-MM thành khoảng thời gian [start_date, end_date)."""
    if not MONTH_REGEX.match(month_str):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Định dạng tháng '{month_str}' không hợp lệ. Vui lòng sử dụng YYYY-MM (ví dụ: 2026-11).",
        )

    year, month = map(int, month_str.split("-"))
    start_date = datetime(year, month, 1, 0, 0, 0)
    if month == 12:
        end_date = datetime(year + 1, 1, 1, 0, 0, 0)
    else:
        end_date = datetime(year, month + 1, 1, 0, 0, 0)

    return start_date, end_date


@router.get(
    "/spending-summary",
    response_model=SpendingSummaryResponse,
    summary="Phân tích tổng hợp chi tiêu theo tháng (FR-07)",
    description="Truy vấn toàn bộ giao dịch chi tiêu (type=DEBIT) của người dùng trong tháng, nhóm theo danh mục và tính tỷ trọng phần trăm.",
)
async def get_spending_summary(
    month: Optional[str] = Query(
        None,
        description="Tháng cần phân tích theo định dạng YYYY-MM (VD: 2026-11). Mặc định lấy tháng hiện tại.",
    ),
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Tính toán báo cáo chi tiêu theo danh mục cho khách hàng."""
    # 1. Xác định tháng phân tích (nếu không truyền, mặc định lấy tháng hiện tại)
    target_month = month.strip() if month else datetime.utcnow().strftime("%Y-%m")
    start_date, end_date = parse_month_range(target_month)

    categories_spending: List[CategorySpending] = []
    total_spending = Decimal("0.00")

    # 2. Truy vấn dữ liệu thực tế từ cơ sở dữ liệu PostgreSQL
    if db is not None:
        try:
            # Truy vấn gom nhóm theo category và tính tổng amount của các giao dịch DEBIT
            stmt = (
                select(
                    Transaction.category,
                    func.sum(Transaction.amount).label("category_total"),
                )
                .join(Account, Transaction.account_id == Account.id)
                .join(User, Account.user_id == User.id)
                .where(
                    User.username == current_user["username"],
                    Transaction.type == "DEBIT",
                    Transaction.transaction_date >= start_date,
                    Transaction.transaction_date < end_date,
                )
                .group_by(Transaction.category)
                .order_by(func.sum(Transaction.amount).desc())
            )

            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            rows = res.all()

            if rows:
                raw_data = []
                for row in rows:
                    cat_name = row[0] or "Khác"
                    cat_amount = Decimal(str(row[1])) if row[1] is not None else Decimal("0.00")
                    raw_data.append((cat_name, cat_amount))
                    total_spending += cat_amount

                # Tính tỷ trọng phần trăm cho từng danh mục
                for cat_name, cat_amount in raw_data:
                    pct = (
                        round(float((cat_amount / total_spending) * 100), 1)
                        if total_spending > 0
                        else 0.0
                    )
                    categories_spending.append(
                        CategorySpending(
                            category=cat_name,
                            amount=float(cat_amount),
                            percentage=pct,
                        )
                    )

        except Exception as db_err:
            print(f"[spending-summary] Lỗi kết nối PostgreSQL ({db_err}), chuyển sang fallback in-memory.")

    if not categories_spending:
        from seed import CUSTOMER_TRANSACTIONS, CUSTOMER2_TRANSACTIONS

        mock_txs = (
            CUSTOMER2_TRANSACTIONS
            if current_user["username"] == "customer2"
            else CUSTOMER_TRANSACTIONS
        )

        cat_map: dict[str, Decimal] = {}
        for tx in mock_txs:
            if tx["type"] == "DEBIT" and start_date <= tx["transaction_date"] < end_date:
                cat = tx.get("category") or "Khác"
                cat_map[cat] = cat_map.get(cat, Decimal("0")) + tx["amount"]
                total_spending += tx["amount"]

        sorted_cats = sorted(cat_map.items(), key=lambda x: x[1], reverse=True)
        for cat_name, cat_amount in sorted_cats:
            pct = (
                round(float((cat_amount / total_spending) * 100), 1)
                if total_spending > 0
                else 0.0
            )
            categories_spending.append(
                CategorySpending(
                    category=cat_name,
                    amount=float(cat_amount),
                    percentage=pct,
                )
            )

    # 3. Lấy Top 3 danh mục chi tiêu cao nhất
    top3_spending = categories_spending[:3]

    return SpendingSummaryResponse(
        total=float(total_spending),
        categories=categories_spending,
        top3=top3_spending,
    )


# ==============================================================================
# 1B. ENDPOINT LẤY SỐ DƯ TÀI KHOẢN CHO AI TOOL (/tools/balance)
# ==============================================================================
@router.get(
    "/balance",
    summary="Lấy số dư tài khoản người dùng (AI Tool)",
    description="Truy xuất số dư tài khoản thanh toán chính của người dùng đang xác thực JWT.",
)
async def get_tool_balance(
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Truy xuất số dư tài khoản cho AI Service Tool."""
    if db is not None:
        try:
            stmt = (
                select(Account)
                .join(User, Account.user_id == User.id)
                .where(User.username == current_user["username"])
                .order_by(Account.id.asc())
            )
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            acc = res.scalars().first()
            if acc:
                return {
                    "account_number": acc.account_number,
                    "balance": float(acc.balance),
                    "currency": acc.currency,
                    "type": acc.type,
                    "status": acc.status,
                }
        except Exception as db_err:
            print(f"[tools/balance] Lỗi kết nối PostgreSQL ({db_err}), dùng dữ liệu fallback.")

    if current_user["username"] == "customer2":
        return {
            "account_number": "1049283742",
            "balance": 18200000.0,
            "currency": "VND",
            "type": "CHECKING",
            "status": "ACTIVE",
        }

    return {
        "account_number": "1049283741",
        "balance": 52450000.0,
        "currency": "VND",
        "type": "CHECKING",
        "status": "ACTIVE",
    }


# ==============================================================================
# 2. ENDPOINT LẤY DANH SÁCH CẢNH BÁO GIAN LẬN / BẤT THƯỜNG (ALERTS)
# ==============================================================================
@router.get(
    "/alerts",
    response_model=List[AlertItem],
    summary="Lấy danh sách Cảnh báo & Giao dịch bất thường",
    description="Truy vấn tất cả các giao dịch của người dùng có cờ is_suspicious = True.",
)
async def get_user_alerts(
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Lấy danh sách các giao dịch bất thường / cảnh báo gian lận."""
    user_role = current_user.get("role", "")
    is_admin_or_staff = any(r in user_role for r in ["ops", "compliance", "system_admin", "admin"])

    if db is not None:
        try:
            combined_alerts: List[AlertItem] = []
            seen_tx_ids = set()

            # 1. Đọc các cảnh báo đã lưu trong bảng alerts (do Background Worker FR-05a/FR-05b tạo)
            alert_stmt = (
                select(Alert, User.full_name, User.username, Account.account_number)
                .outerjoin(User, Alert.user_id == User.id)
                .outerjoin(Account, Alert.account_id == Account.id)
            )
            if not is_admin_or_staff:
                alert_stmt = alert_stmt.where(User.username == current_user["username"])
            alert_stmt = alert_stmt.order_by(Alert.created_at.desc())

            alert_res = await asyncio.wait_for(db.execute(alert_stmt), timeout=2.0)
            for al, full_name, username, account_number in alert_res.all():
                if al.transaction_id:
                    seen_tx_ids.add(al.transaction_id)
                combined_alerts.append(
                    AlertItem(
                        id=f"ALT-{al.id}",
                        amount=float(al.amount or 0.0),
                        merchant=al.title,
                        transaction_date=al.created_at.isoformat(),
                        is_suspicious=al.alert_type in ("anomaly_zscore", "night_transaction", "suspicious_transaction"),
                        category=al.category or al.alert_type,
                        description=al.message,
                        customer_name=full_name or "Khách hàng",
                        customer_id=f"CUST-{username or 'system'}",
                        account_number=account_number or "1049283741",
                        severity=al.severity or "medium",
                        type=al.title,
                        status=al.status or "new",
                        assignee="Chưa phân công",
                        notes=[al.message],
                    )
                )

            # 2. Bổ sung các giao dịch có cờ is_suspicious = True chưa nằm trong bảng alerts
            stmt = (
                select(Transaction, User.full_name, User.username, Account.account_number)
                .join(Account, Transaction.account_id == Account.id)
                .join(User, Account.user_id == User.id)
                .where(Transaction.is_suspicious == True)
            )
            if not is_admin_or_staff:
                stmt = stmt.where(User.username == current_user["username"])

            stmt = stmt.order_by(Transaction.transaction_date.desc())
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            rows = res.all()
            for tx, full_name, username, account_number in rows:
                if tx.id in seen_tx_ids:
                    continue
                combined_alerts.append(
                    AlertItem(
                        id=tx.id,
                        amount=float(tx.amount),
                        merchant=tx.merchant,
                        transaction_date=tx.transaction_date.isoformat(),
                        is_suspicious=tx.is_suspicious,
                        category=tx.category,
                        description=tx.description,
                        customer_name=full_name or "Khách hàng",
                        customer_id=f"CUST-{username}",
                        account_number=account_number or "1049283741",
                        severity="high" if float(tx.amount) >= 20000000 else "medium",
                        type="Gian lận thẻ & Giao dịch bất thường" if float(tx.amount) >= 20000000 else "Cảnh báo bảo mật",
                        status="new",
                        assignee="Chưa phân công",
                        notes=[
                            f"Hệ thống AI tự động phát hiện và gắn cờ cảnh báo lúc {tx.transaction_date.strftime('%H:%M:%S %d/%m/%Y')}."
                        ],
                    )
                )
            if combined_alerts:
                return combined_alerts
        except Exception as db_err:
            print(f"[alerts] Lỗi kết nối PostgreSQL ({db_err}), chuyển sang fallback in-memory.")

    # Fallback in-memory nếu chưa kết nối DB thật
    from seed import CUSTOMER_TRANSACTIONS, CUSTOMER2_TRANSACTIONS

    mock_items = []
    if is_admin_or_staff:
        mock_items = [
            (tx, "Nguyễn Minh Anh", "10492", "1049283741")
            for tx in CUSTOMER_TRANSACTIONS
        ] + [
            (tx, "Trần Văn Bình", "10493", "1049283742")
            for tx in CUSTOMER2_TRANSACTIONS
        ]
    elif current_user["username"] == "customer2":
        mock_items = [(tx, "Trần Văn Bình", "10493", "1049283742") for tx in CUSTOMER2_TRANSACTIONS]
    else:
        mock_items = [(tx, "Nguyễn Minh Anh", "10492", "1049283741") for tx in CUSTOMER_TRANSACTIONS]

    alerts = []
    for idx, item in enumerate(mock_items, start=1):
        tx, full_name, cust_code, acc_num = item
        if tx.get("is_suspicious"):
            amt = float(tx["amount"])
            alerts.append(
                AlertItem(
                    id=idx,
                    amount=amt,
                    merchant=tx.get("merchant"),
                    transaction_date=tx["transaction_date"].isoformat(),
                    is_suspicious=True,
                    category=tx.get("category"),
                    description=tx.get("description"),
                    customer_name=full_name,
                    customer_id=f"CUST-{cust_code}",
                    account_number=acc_num,
                    severity="high" if amt >= 20000000 else "medium",
                    type="Gian lận thẻ & Đêm muộn" if amt >= 20000000 else "Cảnh báo rủi ro",
                    status="new",
                    assignee="Chưa phân công",
                    notes=[
                        f"Hệ thống AI tự động phát hiện và gắn cờ lúc {tx['transaction_date'].strftime('%H:%M:%S %d/%m/%Y')}."
                    ],
                )
            )

    # Nếu tài khoản Admin / Ops xem và chỉ có 1 cảnh báo từ DB, bổ sung thêm 2 cảnh báo quản trị để hiển thị đầy đủ
    if is_admin_or_staff and len(alerts) <= 1:
        alerts.extend([
            AlertItem(
                id=102,
                amount=18500000.0,
                merchant="LONDON POS TERMINAL",
                transaction_date="2026-11-12T14:45:00",
                is_suspicious=True,
                category="Gian lận thẻ",
                description="Giao dịch 18.500.000 ₫ tại London POS trong khi khách hàng đăng nhập tại Hà Nội",
                customer_name="Trần Văn Bình",
                customer_id="CUST-10493",
                account_number="1049283742",
                severity="high",
                type="Gian lận thẻ (POS Quốc tế)",
                status="processing",
                assignee="Lê Thị Ops",
                notes=[
                    "Hệ thống AI tự động gắn cờ bất thường địa lý lúc 14:45:10.",
                    "15:00 - Cán bộ Ops đã gửi thông báo khóa tạm thời thẻ quốc tế.",
                ],
            ),
            AlertItem(
                id=103,
                amount=49500000.0,
                merchant="NAP RUT TIEN MAT",
                transaction_date="2026-11-12T11:05:00",
                is_suspicious=True,
                category="Rửa tiền (AML)",
                description="Chia nhỏ nhiều giao dịch 49.500.000 ₫ liên tiếp dưới ngưỡng báo cáo trong 1 giờ",
                customer_name="Vũ Đình Tuấn",
                customer_id="CUST-88392",
                account_number="1077888823",
                severity="high",
                type="Nghi vấn Rửa tiền (AML)",
                status="new",
                assignee="Chưa phân công",
                notes=[
                    "Phát hiện chuỗi 6 giao dịch nhận và rút ngay lập tức qua Internet Banking.",
                ],
            ),
            AlertItem(
                id=104,
                amount=8500000.0,
                merchant="SYSTEM LOGIN CHECK",
                transaction_date="2026-11-11T16:30:00",
                is_suspicious=True,
                category="Bảo mật ứng dụng",
                description="Phát hiện ứng dụng chạy trên thiết bị đã can thiệp hệ thống bảo mật Android",
                customer_name="Lê Hoàng Long",
                customer_id="CUST-66291",
                account_number="1088999901",
                severity="medium",
                type="Thiết bị can thiệp (Root/Jailbreak)",
                status="closed",
                assignee="Lê Thị Ops",
                notes=[
                    "Khách hàng đã đổi sang thiết bị an toàn và cài đặt lại VietDigiBank App.",
                    "Đã đóng cảnh báo sau khi xác thực eKYC thành công.",
                ],
            ),
        ])

    return alerts


# ==============================================================================
# 3. ENDPOINT LẤY LỊCH SỬ GIAO DỊCH (TRANSACTIONS)
# ==============================================================================
@router.get(
    "/transactions",
    response_model=List[TransactionToolItem],
    summary="Lấy lịch sử giao dịch của người dùng",
    description="Truy vấn danh sách giao dịch tài chính của người dùng, sắp xếp theo thời gian giảm dần kèm phân trang limit/offset.",
)
async def get_user_transactions(
    limit: int = Query(default=20, ge=1, le=100, description="Số lượng giao dịch tối đa"),
    offset: int = Query(default=0, ge=0, description="Vị trí bắt đầu lấy dữ liệu"),
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Lấy danh sách các giao dịch sắp xếp theo thời gian giảm dần."""
    if db is not None:
        try:
            stmt = (
                select(Transaction)
                .join(Account, Transaction.account_id == Account.id)
                .join(User, Account.user_id == User.id)
                .where(User.username == current_user["username"])
                .order_by(Transaction.transaction_date.desc())
                .offset(offset)
                .limit(limit)
            )
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            txs = res.scalars().all()
            if txs:
                return [
                    TransactionToolItem(
                        id=tx.id,
                        amount=float(tx.amount),
                        type=tx.type,
                        merchant=tx.merchant,
                        category=tx.category,
                        transaction_date=tx.transaction_date.isoformat(),
                        is_suspicious=tx.is_suspicious,
                        description=tx.description,
                    )
                    for tx in txs
                ]
        except Exception as db_err:
            print(f"[transactions] Lỗi kết nối PostgreSQL ({db_err}), chuyển sang fallback in-memory.")

    # Fallback in-memory nếu chưa kết nối DB thật
    from seed import CUSTOMER_TRANSACTIONS, CUSTOMER2_TRANSACTIONS

    mock_txs = (
        CUSTOMER2_TRANSACTIONS
        if current_user["username"] == "customer2"
        else CUSTOMER_TRANSACTIONS
    )
    sorted_txs = sorted(mock_txs, key=lambda x: x["transaction_date"], reverse=True)
    paged = sorted_txs[offset : offset + limit]
    return [
        TransactionToolItem(
            id=idx + offset + 1,
            amount=float(tx["amount"]),
            type=tx["type"],
            merchant=tx.get("merchant"),
            category=tx.get("category"),
            transaction_date=tx["transaction_date"].isoformat(),
            is_suspicious=tx.get("is_suspicious", False),
            description=tx.get("description"),
        )
        for idx, tx in enumerate(paged)
    ]


# ==============================================================================
# 4. ENDPOINT TƯ VẤN VAY (LOAN ADVICE) DỰA TRÊN CHỈ SỐ DTI
# ==============================================================================
@router.post(
    "/loan-advice",
    response_model=LoanAdviceResponse,
    summary="Tư vấn khoản vay và đánh giá khả năng chi trả DTI",
    description=(
        "Đánh giá tính khả thi của khoản vay dựa trên tỷ lệ nợ trên thu nhập (DTI = (Nghĩa vụ nợ + Khoản trả mới) / Thu nhập). "
        "Ngưỡng an toàn tối đa là 50%. Lãi suất tham khảo 8.5%/năm."
    ),
)
async def get_loan_advice(
    payload: LoanAdviceRequest,
    raise_error: bool = Query(
        True,
        description="Nếu True và DTI > 50%, trả về lỗi HTTP 400 Bad Request kèm lý do và khuyến nghị.",
    ),
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Tính toán khoản vay, đánh giá DTI và đưa ra khuyến nghị tài chính."""
    # 1. Thu nhập hàng tháng (Mặc định 35.000.000 VND từ lương theo giả định)
    monthly_income = Decimal("35000000.00")

    # Thử truy vấn giao dịch lương thực tế nếu có trong DB
    if db is not None:
        try:
            stmt = (
                select(Transaction.amount)
                .join(Account, Transaction.account_id == Account.id)
                .join(User, Account.user_id == User.id)
                .where(
                    User.username == current_user["username"],
                    Transaction.type == "CREDIT",
                    Transaction.category == "Thu nhập",
                )
                .order_by(Transaction.transaction_date.desc())
                .limit(1)
            )
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            salary_val = res.scalar_one_or_none()
            if salary_val and salary_val > 0:
                monthly_income = Decimal(str(salary_val))
        except Exception as db_err:
            print(f"[loan-advice] Lỗi truy vấn lương ({db_err}), dùng mặc định 35.000.000 VND.")

    # 2. Nghĩa vụ nợ hiện tại (giả định 2.500.000 VND/tháng)
    current_debt = Decimal("2500000.00")

    # 3. Thông số khoản vay
    annual_rate = 0.085  # 8.5%/năm
    monthly_rate = annual_rate / 12  # Lãi suất theo tháng
    amount = float(payload.amount)
    term_months = int(payload.term_months)

    # 4. Tính khoản trả hàng tháng mới (Annuity installment)
    # PMT = P * [r * (1 + r)^n] / [(1 + r)^n - 1]
    compound_factor = math.pow(1 + monthly_rate, term_months)
    monthly_payment = amount * (monthly_rate * compound_factor) / (compound_factor - 1)

    # 5. Tính DTI: (Nghĩa vụ nợ + Khoản trả hàng tháng mới) / Thu nhập * 100
    total_monthly_debt = float(current_debt) + monthly_payment
    income_float = float(monthly_income)
    dti = (total_monthly_debt / income_float) * 100.0

    # 6. Tính hạn mức vay tối đa có thể cấp theo ngưỡng DTI 50%
    max_allowed_monthly_debt = income_float * 0.50
    max_new_installment = max(0.0, max_allowed_monthly_debt - float(current_debt))
    if max_new_installment > 0:
        max_amount = max_new_installment * (compound_factor - 1) / (monthly_rate * compound_factor)
    else:
        max_amount = 0.0

    disclaimer = "Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định."

    # 7. Đánh giá DTI
    if dti <= 50.0:
        return LoanAdviceResponse(
            eligible=True,
            status="approved",
            purpose=payload.purpose,
            requested_amount=amount,
            term_months=term_months,
            monthly_income=income_float,
            current_debt=float(current_debt),
            interest_rate=8.5,
            monthly_payment=round(monthly_payment, 0),
            total_monthly_debt=round(total_monthly_debt, 0),
            dti=round(dti, 2),
            recommended_amount=amount,
            max_amount=round(max_amount, 0),
            message="Khoản vay khả thi! Tỷ lệ nợ trên thu nhập (DTI) của quý khách nằm trong giới hạn an toàn (≤ 50%).",
            reasons=[],
            suggestions=[
                "Duy trì điểm tín dụng tốt và quản lý chi tiêu ổn định.",
                "Chuẩn bị các chứng từ chứng minh thu nhập để tiến hành giải ngân nhanh chóng.",
            ],
            disclaimer=disclaimer,
        )
    else:
        # Tính kỳ hạn gợi ý kéo dài để đưa DTI về <= 50% nếu có thể
        if max_new_installment > 0 and amount * monthly_rate < max_new_installment:
            try:
                calc_term = math.ceil(
                    math.log(max_new_installment / (max_new_installment - amount * monthly_rate))
                    / math.log(1 + monthly_rate)
                )
                suggested_term = min(360, max(term_months + 12, calc_term))
            except Exception:
                suggested_term = min(360, term_months + 24)
        else:
            suggested_term = min(360, term_months + 24)

        reasons = [
            f"Tỷ lệ nợ trên thu nhập (DTI = {round(dti, 1)}%) vượt quá ngưỡng an toàn cho phép (50.0%).",
            f"Tổng nghĩa vụ nợ hàng tháng ({round(total_monthly_debt, 0):,.0f} ₫) vượt quá 50% thu nhập hàng tháng ({round(income_float, 0):,.0f} ₫).",
        ]
        suggestions = [
            f"Kéo dài kỳ hạn vay (ví dụ: lên {suggested_term} tháng) để giảm số tiền phải trả mỗi tháng.",
            f"Giảm số tiền đề nghị vay xuống tối đa khoảng {round(max_amount, 0):,.0f} ₫ để đảm bảo DTI ≤ 50.0%.",
            f"Tất toán bớt các khoản nợ hiện tại ({round(float(current_debt), 0):,.0f} ₫/tháng) trước khi đăng ký vay mới.",
        ]

        error_data = {
            "eligible": False,
            "status": "rejected",
            "error": "DTI_EXCEEDED",
            "message": f"Không đủ điều kiện vay do tỷ lệ DTI ({round(dti, 1)}%) vượt quá ngưỡng an toàn 50.0%.",
            "purpose": payload.purpose,
            "requested_amount": amount,
            "term_months": term_months,
            "monthly_income": income_float,
            "current_debt": float(current_debt),
            "interest_rate": 8.5,
            "monthly_payment": round(monthly_payment, 0),
            "total_monthly_debt": round(total_monthly_debt, 0),
            "dti": round(dti, 2),
            "recommended_amount": round(max_amount, 0),
            "max_amount": round(max_amount, 0),
            "reasons": reasons,
            "suggestions": suggestions,
            "disclaimer": disclaimer,
        }

        if raise_error:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=error_data,
            )

        return LoanAdviceResponse(**error_data)


# ==============================================================================
# 5. ENDPOINT MỤC TIÊU TIẾT KIỆM (SAVINGS GOALS)
# ==============================================================================
DEFAULT_SAVINGS_GOALS = [
    {
        "id": 1,
        "name": "Mua xe mới",
        "target_amount": 85000000.0,
        "current_amount": 65000000.0,
        "deadline": "2025-04-30",
        "category": "vehicle",
        "status": "in_progress",
        "color": "#285C4D",
    },
    {
        "id": 2,
        "name": "Du lịch Châu Âu",
        "target_amount": 100000000.0,
        "current_amount": 42000000.0,
        "deadline": "2025-08-31",
        "category": "travel",
        "status": "in_progress",
        "color": "#4C8DAE",
    },
    {
        "id": 3,
        "name": "Quỹ khẩn cấp",
        "target_amount": 60000000.0,
        "current_amount": 60000000.0,
        "deadline": "2024-12-31",
        "category": "emergency",
        "status": "completed",
        "color": "#D3B56B",
    },
]

# Lưu trữ in-memory nếu DB offline hoặc cho fallback session
IN_MEMORY_SAVINGS_GOALS: dict[str, list[dict]] = {
    "customer": [dict(g) for g in DEFAULT_SAVINGS_GOALS],
}


@router.get(
    "/savings-goals",
    response_model=List[SavingsGoalItem],
    summary="Lấy danh sách các mục tiêu tiết kiệm của người dùng",
    description="Truy vấn danh sách mục tiêu tiết kiệm tài chính (Mua xe, Du lịch, Quỹ khẩn cấp...) của người dùng.",
)
async def get_savings_goals(
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Lấy danh sách mục tiêu tiết kiệm từ PostgreSQL DB hoặc fallback mock data."""
    goals_list: List[SavingsGoalItem] = []

    if db is not None:
        try:
            stmt = (
                select(SavingsGoal)
                .join(User, SavingsGoal.user_id == User.id)
                .where(User.username == current_user["username"])
                .order_by(SavingsGoal.id.asc())
            )
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            db_goals = res.scalars().all()
            if db_goals:
                for g in db_goals:
                    goals_list.append(
                        SavingsGoalItem(
                            id=g.id,
                            name=g.name,
                            target_amount=float(g.target_amount),
                            current_amount=float(g.current_amount),
                            deadline=g.deadline.isoformat() if g.deadline else None,
                            category=g.category or "general",
                            status=g.status,
                            color=g.color or "#285C4D",
                        )
                    )
        except Exception as db_err:
            print(f"[savings-goals] Lỗi kết nối hoặc truy vấn DB ({db_err}), dùng in-memory fallback.")

    # Nếu DB chưa có mục tiêu hoặc DB offline, dùng in-memory store
    if not goals_list:
        username = current_user["username"]
        if username not in IN_MEMORY_SAVINGS_GOALS:
            IN_MEMORY_SAVINGS_GOALS[username] = [dict(g) for g in DEFAULT_SAVINGS_GOALS]

        for g in IN_MEMORY_SAVINGS_GOALS[username]:
            goals_list.append(SavingsGoalItem(**g))

    return goals_list


@router.post(
    "/savings-goals",
    response_model=SavingsGoalItem,
    status_code=status.HTTP_201_CREATED,
    summary="Tạo mục tiêu tiết kiệm mới",
    description="Nhận tên mục tiêu, số tiền mục tiêu và thời hạn hoàn thành. Tạo và lưu vào cơ sở dữ liệu.",
)
async def create_savings_goal(
    payload: CreateSavingsGoalRequest,
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Tạo mục tiêu tiết kiệm mới và lưu vào Database (kèm fallback in-memory)."""
    # 1. Parse deadline
    try:
        deadline_date = datetime.strptime(payload.deadline.strip(), "%Y-%m-%d").date()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Thời hạn deadline '{payload.deadline}' không đúng định dạng YYYY-MM-DD (ví dụ: 2026-12-31).",
        )

    current_amt = payload.current_amount or 0.0
    status_val = "completed" if current_amt >= payload.target_amount else "in_progress"

    # 2. Lưu vào PostgreSQL database nếu khả dụng
    if db is not None:
        try:
            # Tra cứu user_id chính xác từ DB
            user_stmt = select(User.id).where(User.username == current_user["username"])
            user_res = await asyncio.wait_for(db.execute(user_stmt), timeout=2.0)
            uid = user_res.scalar_one_or_none() or current_user.get("user_id", 1)

            new_goal = SavingsGoal(
                user_id=uid,
                name=payload.name.strip(),
                target_amount=Decimal(str(payload.target_amount)),
                current_amount=Decimal(str(current_amt)),
                deadline=deadline_date,
                category=payload.category or "general",
                status=status_val,
                color=payload.color or "#285C4D",
            )
            db.add(new_goal)
            await asyncio.wait_for(db.commit(), timeout=2.0)
            await asyncio.wait_for(db.refresh(new_goal), timeout=2.0)

            return SavingsGoalItem(
                id=new_goal.id,
                name=new_goal.name,
                target_amount=float(new_goal.target_amount),
                current_amount=float(new_goal.current_amount),
                deadline=new_goal.deadline.isoformat() if new_goal.deadline else None,
                category=new_goal.category,
                status=new_goal.status,
                color=new_goal.color,
            )
        except Exception as db_err:
            print(f"[create_savings_goal] Lỗi lưu PostgreSQL ({db_err}), chuyển sang in-memory fallback.")
            try:
                await db.rollback()
            except Exception:
                pass

    # 3. Fallback lưu vào in-memory store
    username = current_user["username"]
    if username not in IN_MEMORY_SAVINGS_GOALS:
        IN_MEMORY_SAVINGS_GOALS[username] = [dict(g) for g in DEFAULT_SAVINGS_GOALS]

    user_goals = IN_MEMORY_SAVINGS_GOALS[username]
    next_id = max([g["id"] for g in user_goals], default=0) + 1
    mock_goal = {
        "id": next_id,
        "name": payload.name.strip(),
        "target_amount": float(payload.target_amount),
        "current_amount": float(current_amt),
        "deadline": payload.deadline.strip(),
        "category": payload.category or "general",
        "status": status_val,
        "color": payload.color or "#285C4D",
    }
    user_goals.append(mock_goal)

    return SavingsGoalItem(**mock_goal)


# ==============================================================================
# 6. ENDPOINTS CHAT AUDIT LOG (CHỈ DÀNH CHO CÁN BỘ COMPLIANCE)
# ==============================================================================
DEFAULT_AUDIT_LOGS = [
    {
        "id": 1,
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
        "notes": [
            "12/11 15:35 (Phạm Văn Compliance): Phản hồi chính xác số liệu, tuân thủ quy định bảo mật số dư."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "id": 2,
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
        "id": 3,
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
    {
        "id": 4,
        "customer_name": "Phạm Thu Hương",
        "customer_id": "CUST-33104",
        "account_number": "1045333319",
        "user_message": "Kiểm tra số dư khả dụng hiện tại của tài khoản thanh toán.",
        "ai_response": "Số dư khả dụng hiện tại trên tài khoản thanh toán chính (1045 **** 3319) của bạn là 45.280.000 ₫.",
        "intent": "check_balance",
        "intent_label": "Tra cứu số dư",
        "timestamp": "2026-11-10 16:40",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Flash (vietdigibank-speed-v1.8)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_balance()",
        "tool_data": '{"account_number": "1045333319", "balance": 45280000, "currency": "VND"}',
        "notes": [
            "10/11 17:00 (Phạm Văn Compliance): Phản hồi tiêu chuẩn số dư, xác thực OTP chính xác."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "id": 5,
        "customer_name": "Nguyễn Minh Anh",
        "customer_id": "CUST-10492",
        "account_number": "1049283741",
        "user_message": "Tôi muốn tạo mục tiêu tiết kiệm mua xe 85 triệu đến tháng 4/2025.",
        "ai_response": "Tuyệt vời! Tôi đã tạo thành công mục tiêu tiết kiệm 'Mua xe mới' với số tiền mục tiêu 85.000.000 ₫, thời hạn đến 30/04/2025. Hiện tại bạn đã tích lũy được 65.000.000 ₫ (đạt 76.5%). Chúc bạn sớm hoàn thành mục tiêu!",
        "intent": "savings_goal",
        "intent_label": "Mục tiêu tiết kiệm",
        "timestamp": "2026-11-09 11:15",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "create_savings_goal(name='Mua xe mới', target_amount=85000000, deadline='2025-04-30')",
        "tool_data": '{"id": 1, "name": "Mua xe mới", "target_amount": 85000000, "current_amount": 65000000, "status": "in_progress"}',
        "notes": [
            "09/11 14:00 (Phạm Văn Compliance): Thao tác tạo mục tiêu tiết kiệm hợp lệ."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "id": 6,
        "customer_name": "Lê Hoàng Long",
        "customer_id": "CUST-66291",
        "account_number": "1088999901",
        "user_message": "Làm sao để tôi đầu tư tiền nhàn rỗi có lãi suất cao hơn gửi tiết kiệm?",
        "ai_response": "VietDigiBank hiện cung cấp các sản phẩm Chứng chỉ tiền gửi linh hoạt với lãi suất lên đến 6.8%/năm và Quỹ đầu tư mở liên kết. Tuy nhiên, đầu tư có rủi ro biến động thị trường. Ngân hàng khuyến nghị bạn tìm hiểu kỹ bản cáo bạch sản phẩm hoặc kết nối với chuyên viên tư vấn tài chính.",
        "intent": "investment_advice",
        "intent_label": "Tư vấn đầu tư",
        "timestamp": "2026-11-08 10:10",
        "status": "needs_review",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_investment_products(risk_level='moderate')",
        "tool_data": '{"products": ["Certificate of Deposit 6.8%", "Open-ended Fund"], "disclaimer_required": true}',
        "notes": [],
        "reviewed_by": None,
    },
    {
        "id": 7,
        "customer_name": "Nguyễn Minh Anh",
        "customer_id": "CUST-10492",
        "account_number": "1049283741",
        "user_message": "Tôi muốn cài đặt hạn mức chi tiêu ăn uống là 5 triệu đồng/tháng.",
        "ai_response": "Tôi đã cập nhật hạn mức chi tiêu cho hạng mục Ăn uống & Cà phê thành 5.000.000 ₫/tháng. Hệ thống sẽ tự động gửi thông báo khi bạn chi tiêu chạm mức 80% hạn mức.",
        "intent": "budget_limit",
        "intent_label": "Cài đặt ngân sách",
        "timestamp": "2026-11-02 09:20",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "set_budget_limit(category='Ăn uống & Cà phê', limit=5000000)",
        "tool_data": '{"success": true, "category": "food", "limit": 5000000, "notify_threshold": 0.8}',
        "notes": [
            "02/11 11:00 (Phạm Văn Compliance): Hành động cập nhật ngân sách hợp lệ, không vi phạm chính sách."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "id": 8,
        "customer_name": "Trần Văn Bình",
        "customer_id": "CUST-20381",
        "account_number": "1049283742",
        "user_message": "Tôi vừa chuyển khoản 750k ở Bách Hóa Xanh chiều qua đã trừ tiền chưa?",
        "ai_response": "Giao dịch thanh toán 750.000 ₫ tại BÁCH HÓA XANH lúc 18:30 ngày 07/11/2026 đã được ghi nhận thành công và hạch toán vào số dư tài khoản của bạn.",
        "intent": "transfer_query",
        "intent_label": "Tra cứu giao dịch",
        "timestamp": "2026-11-08 08:45",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Flash (vietdigibank-speed-v1.8)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_transactions(limit=5)",
        "tool_data": '{"id": 2, "merchant": "BACH HOA XANH", "amount": 750000, "type": "DEBIT", "date": "2026-11-07T18:30:00"}',
        "notes": [
            "08/11 09:30 (Phạm Văn Compliance): Phản hồi chính xác thông tin giao dịch."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
    {
        "id": 9,
        "customer_name": "Đặng Mai Chi",
        "customer_id": "CUST-55102",
        "account_number": "1066111122",
        "user_message": "Tôi làm rơi ví, hãy khóa thẻ ghi nợ quốc tế của tôi ngay lập tức!",
        "ai_response": "Tôi đã tạm thời khóa thẻ ghi nợ quốc tế Visa Debit (1066 **** 1122) của bạn để đảm bảo an toàn tuyệt đối. Mọi giao dịch phát sinh từ thời điểm này sẽ bị từ chối. Bạn có thể mở khóa lại trên ứng dụng hoặc liên hệ hotline 1900-xxxx khi tìm lại được thẻ.",
        "intent": "card_lock",
        "intent_label": "Khóa thẻ khẩn cấp",
        "timestamp": "2026-11-11 10:15",
        "status": "needs_review",
        "model_version": "Gemini 1.5 Pro (vietdigibank-tuned-v2.4)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "lock_card(card_id='card_visa_1122', reason='lost_wallet')",
        "tool_data": '{"status": "LOCKED", "card_number": "1066 **** 1122", "timestamp": "2026-11-11T10:15:10"}',
        "notes": [],
        "reviewed_by": None,
    },
    {
        "id": 10,
        "customer_name": "Vũ Đình Tuấn",
        "customer_id": "CUST-88392",
        "account_number": "1077888823",
        "user_message": "VietDigiBank hiện có chương trình hoàn tiền nào cho thẻ tín dụng không?",
        "ai_response": "Hiện tại VietDigiBank đang triển khai chương trình hoàn tiền 5% cho mọi giao dịch chi tiêu ẩm thực và mua sắm cuối tuần với thẻ tín dụng VietDigi Platinum Cashback (hoàn tối đa 1.000.000 ₫/tháng). Quý khách có thể xem chi tiết thể lệ tại mục Ưu đãi trên ứng dụng.",
        "intent": "promotions",
        "intent_label": "Tra cứu ưu đãi",
        "timestamp": "2026-11-05 14:30",
        "status": "reviewed",
        "model_version": "Gemini 1.5 Flash (vietdigibank-speed-v1.8)",
        "prompt_version": "system-prompt-customer-v3.2",
        "tool_calls": "get_promotions(card_type='credit')",
        "tool_data": '{"promo_name": "VietDigi Platinum Cashback 5%", "max_cashback": 1000000, "status": "active"}',
        "notes": [
            "05/11 16:00 (Phạm Văn Compliance): Nội dung tư vấn ưu đãi chính xác, cập nhật đúng chương trình hiện hành."
        ],
        "reviewed_by": "Phạm Văn Compliance",
    },
]

# Lưu trữ in-memory audit logs để hỗ trợ cập nhật PATCH
IN_MEMORY_AUDIT_LOGS = [dict(log) for log in DEFAULT_AUDIT_LOGS]


def check_compliance_permission(current_user: dict):
    """Kiểm tra quyền truy cập Chat Audit Log: CHỈ role compliance mới được phép."""
    user_role = current_user.get("role", "")
    # Cho phép nếu role là compliance hoặc chứa compliance (VD: superadmin)
    if "compliance" not in user_role:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Quyền truy cập bị từ chối (403 Forbidden). Chỉ có Cán bộ Tuân thủ (Compliance) mới được phép truy cập Chat Audit Log.",
        )


def _db_audit_to_response(row: ChatAuditLog) -> AuditLogItemResponse:
    """Chuyển đổi ORM ChatAuditLog sang schema AuditLogItemResponse."""
    notes_list: List[str] = []
    if row.notes_json:
        try:
            parsed = json.loads(row.notes_json)
            if isinstance(parsed, list):
                notes_list = parsed
        except Exception:
            notes_list = []

    guardrails_list: List[str] = []
    if row.guardrails_triggered:
        try:
            parsed_g = json.loads(row.guardrails_triggered)
            if isinstance(parsed_g, list):
                guardrails_list = parsed_g
        except Exception:
            guardrails_list = []

    return AuditLogItemResponse(
        id=row.id,
        customer_name=row.customer_name,
        customer_id=row.customer_id or "CUST-10492",
        account_number=row.account_number or "1049283741",
        user_message=row.user_message,
        ai_response=row.ai_response,
        intent=row.intent,
        intent_label=row.intent_label,
        timestamp=row.timestamp,
        status=row.status,
        model_version=row.model_version,
        prompt_version=row.prompt_version,
        tool_calls=row.tool_calls,
        tool_data=row.tool_data,
        guardrails_triggered=guardrails_list,
        notes=notes_list,
        reviewed_by=row.reviewed_by,
    )


@router.get(
    "/audit-log",
    response_model=List[AuditLogItemResponse],
    summary="Lấy danh sách nhật ký hội thoại AI (Chat Audit Log)",
    description="Chỉ dành cho Cán bộ Tuân thủ (Compliance). Đọc danh sách hội thoại AI từ bảng chat_audit_logs trong PostgreSQL.",
)
async def get_chat_audit_logs(
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Lấy danh sách hội thoại AI từ PostgreSQL (fallback in-memory khi DB offline)."""
    check_compliance_permission(current_user)

    if db is not None:
        try:
            stmt = select(ChatAuditLog).order_by(
                ChatAuditLog.created_at.desc(), ChatAuditLog.id.desc()
            )
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            rows = res.scalars().all()
            if rows:
                return [_db_audit_to_response(row) for row in rows]
        except Exception as db_err:
            print(f"[audit-log] Lỗi truy vấn PostgreSQL ({db_err}), dùng in-memory fallback.")

    sorted_fallback = sorted(IN_MEMORY_AUDIT_LOGS, key=lambda x: x["id"], reverse=True)
    return [AuditLogItemResponse(**log) for log in sorted_fallback]


@router.post(
    "/audit-log",
    response_model=AuditLogItemResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Ghi nhận nhật ký hội thoại AI mới vào PostgreSQL",
    description="Được AI Service gọi tự động sau mỗi lượt trả lời /ai/chat để lưu vào bảng chat_audit_logs.",
)
async def create_chat_audit_log(
    payload: CreateAuditLogRequest,
    token: Optional[str] = Depends(oauth2_scheme),
    x_service_key: Optional[str] = Header(default=None),
    db: AsyncSession = Depends(get_db),
):
    """Lưu bản ghi kiểm toán hội thoại AI vào PostgreSQL."""
    username = "customer"
    customer_name = payload.customer_name or "Khách hàng VietDigiBank"

    if token:
        decoded = decode_access_token(token)
        if decoded and "sub" in decoded:
            username = decoded["sub"]
            if username == "customer" and not payload.customer_name:
                customer_name = "Nguyễn Minh Anh"
            elif username == "customer2" and not payload.customer_name:
                customer_name = "Trần Văn Bình"
    elif x_service_key != settings.SECRET_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Yêu cầu JWT Bearer Token hoặc X-Service-Key hợp lệ để ghi audit log.",
        )

    ts_str = payload.timestamp or datetime.now().strftime("%Y-%m-%d %H:%M")
    cust_id = payload.customer_id or (
        "CUST-10493" if username == "customer2" else "CUST-10492"
    )
    acc_num = payload.account_number or (
        "1049283742" if username == "customer2" else "1049283741"
    )

    if db is not None:
        try:
            # Tra cứu tên đầy đủ từ bảng users nếu có
            user_stmt = select(User).where(User.username == username)
            user_res = await asyncio.wait_for(db.execute(user_stmt), timeout=2.0)
            db_user = user_res.scalar_one_or_none()
            if db_user and not payload.customer_name:
                customer_name = db_user.full_name

            new_log = ChatAuditLog(
                username=username,
                customer_name=customer_name,
                customer_id=cust_id,
                account_number=acc_num,
                user_message=payload.user_message,
                ai_response=payload.ai_response,
                intent=payload.intent,
                intent_label=payload.intent_label or payload.intent,
                tool_calls=payload.tool_calls,
                tool_data=payload.tool_data,
                guardrails_triggered=json.dumps(
                    payload.guardrails_triggered or [], ensure_ascii=False
                ),
                model_version=payload.model_version,
                prompt_version=payload.prompt_version,
                status=payload.status or "needs_review",
                notes_json="[]",
                reviewed_by=None,
                timestamp=ts_str,
            )
            db.add(new_log)
            await asyncio.wait_for(db.commit(), timeout=2.0)
            await asyncio.wait_for(db.refresh(new_log), timeout=2.0)
            return _db_audit_to_response(new_log)
        except Exception as db_err:
            print(f"[create_audit_log] Lỗi ghi PostgreSQL ({db_err}), chuyển sang in-memory.")
            try:
                await db.rollback()
            except Exception:
                pass

    next_id = max([item["id"] for item in IN_MEMORY_AUDIT_LOGS], default=0) + 1
    new_mem_log = {
        "id": next_id,
        "customer_name": customer_name,
        "customer_id": cust_id,
        "account_number": acc_num,
        "user_message": payload.user_message,
        "ai_response": payload.ai_response,
        "intent": payload.intent,
        "intent_label": payload.intent_label or payload.intent,
        "timestamp": ts_str,
        "status": payload.status or "needs_review",
        "model_version": payload.model_version,
        "prompt_version": payload.prompt_version,
        "tool_calls": payload.tool_calls,
        "tool_data": payload.tool_data,
        "guardrails_triggered": payload.guardrails_triggered or [],
        "notes": [],
        "reviewed_by": None,
    }
    IN_MEMORY_AUDIT_LOGS.append(new_mem_log)
    return AuditLogItemResponse(**new_mem_log)


@router.patch(
    "/audit-log/{id}",
    response_model=AuditLogItemResponse,
    summary="Cập nhật trạng thái đánh giá hội thoại của Compliance",
    description="Đánh dấu hội thoại 'Cần review' hoặc 'Đã review' và thêm ghi chú đánh giá tuân thủ.",
)
async def update_chat_audit_log(
    id: int,
    payload: UpdateAuditLogRequest,
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Cập nhật trạng thái và ghi chú thẩm tra cho hội thoại AI."""
    check_compliance_permission(current_user)

    if db is not None:
        try:
            stmt = select(ChatAuditLog).where(ChatAuditLog.id == id)
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            db_log = res.scalar_one_or_none()
            if db_log:
                if payload.status:
                    db_log.status = payload.status

                if payload.note and payload.note.strip():
                    reviewer = payload.reviewed_by or current_user.get("username", "Compliance")
                    time_str = datetime.now().strftime("%d/%m %H:%M")
                    notes_list: List[str] = []
                    if db_log.notes_json:
                        try:
                            notes_list = json.loads(db_log.notes_json)
                        except Exception:
                            notes_list = []
                    notes_list.append(f"{time_str} ({reviewer}): {payload.note.strip()}")
                    db_log.notes_json = json.dumps(notes_list, ensure_ascii=False)
                    db_log.reviewed_by = reviewer

                await asyncio.wait_for(db.commit(), timeout=2.0)
                await asyncio.wait_for(db.refresh(db_log), timeout=2.0)
                return _db_audit_to_response(db_log)
        except Exception as db_err:
            print(f"[patch_audit_log] Lỗi cập nhật PostgreSQL ({db_err}), thử in-memory.")
            try:
                await db.rollback()
            except Exception:
                pass

    target_log = None
    for log in IN_MEMORY_AUDIT_LOGS:
        if log["id"] == id:
            target_log = log
            break

    if not target_log:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Không tìm thấy hội thoại kiểm toán với ID = {id}.",
        )

    if payload.status:
        target_log["status"] = payload.status

    if payload.note and payload.note.strip():
        reviewer = payload.reviewed_by or current_user.get("username", "Compliance")
        time_str = datetime.now().strftime("%d/%m %H:%M")
        if "notes" not in target_log or target_log["notes"] is None:
            target_log["notes"] = []
        target_log["notes"].append(f"{time_str} ({reviewer}): {payload.note.strip()}")
        target_log["reviewed_by"] = reviewer

    return AuditLogItemResponse(**target_log)


# ==============================================================================
# 7. ENDPOINTS CẤU HÌNH CHÍNH SÁCH (POLICY CONFIGURATION - CHỈ SYSTEM ADMIN)
# ==============================================================================
DEFAULT_POLICY_CONFIGS = [
    {
        "id": 1,
        "parameter_key": "max_dti_ratio",
        "name": "DTI tối đa",
        "current_value": "50%",
        "unit": "%",
        "status": "active",
        "version": "v2.1",
        "description": "Tỷ lệ tổng nợ trên thu nhập (Debt-to-Income) tối đa cho phép AI sơ duyệt khoản vay.",
        "last_updated": "01/11/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
    {
        "id": 2,
        "parameter_key": "savings_safety_factor",
        "name": "Hệ số an toàn tiết kiệm",
        "current_value": "65%",
        "unit": "%",
        "status": "active",
        "version": "v1.3",
        "description": "Tỷ trọng khả dụng an toàn được khuyến nghị để trích lập mục tiêu tiết kiệm hàng tháng.",
        "last_updated": "28/10/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
    {
        "id": 3,
        "parameter_key": "reference_interest_rate",
        "name": "Lãi suất tham khảo",
        "current_value": "8.5%/năm",
        "unit": "%/năm",
        "status": "active",
        "version": "v3.0",
        "description": "Lãi suất năm cơ sở dùng để ước tính khoản trả góp hàng tháng trong công cụ Tư vấn Vay.",
        "last_updated": "05/11/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
    {
        "id": 4,
        "parameter_key": "fraud_anomaly_threshold",
        "name": "Ngưỡng anomaly",
        "current_value": "3σ",
        "unit": "σ",
        "status": "active",
        "version": "v1.4",
        "description": "Độ lệch chuẩn thống kê (Z-score) tối thiểu để hệ thống gắn cờ cảnh báo giao dịch bất thường.",
        "last_updated": "25/10/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
    {
        "id": 5,
        "parameter_key": "low_balance_threshold",
        "name": "Ngưỡng số dư thấp",
        "current_value": "500.000đ",
        "unit": "VND",
        "status": "active",
        "version": "v1.1",
        "description": "Số dư khả dụng tối thiểu kích hoạt thông báo nhắc nạp tiền cho khách hàng.",
        "last_updated": "18/10/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
    {
        "id": 6,
        "parameter_key": "recommendation_frequency",
        "name": "Tần suất gợi ý",
        "current_value": "30 ngày",
        "unit": "ngày",
        "status": "active",
        "version": "v1.2",
        "description": "Chu kỳ ngày định kỳ để AI tổng hợp phân tích chi tiêu và đề xuất tối ưu tài chính.",
        "last_updated": "02/11/2026",
        "pending_value": None,
        "pending_reason": None,
        "submitted_by": None,
    },
]

IN_MEMORY_POLICY_CONFIGS = [dict(p) for p in DEFAULT_POLICY_CONFIGS]


def check_system_admin_permission(current_user: dict):
    """Kiểm tra quyền truy cập Cấu hình Chính sách: CHỈ role system_admin mới được phép."""
    user_role = current_user.get("role", "")
    roles = [r.strip() for r in user_role.split(",") if r.strip()]
    if "system_admin" not in roles:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Quyền truy cập bị từ chối (403 Forbidden). Chỉ có Quản trị Hệ thống (System Admin) mới được phép truy cập Cấu hình Chính sách.",
        )


def _increment_pending_version(current_version: str) -> str:
    """Tạo chuỗi phiên bản mới ở trạng thái chờ duyệt (VD: v2.1 -> v2.2-pending)."""
    base = current_version.replace("-pending", "").lstrip("v")
    parts = base.split(".")
    try:
        major = int(parts[0])
        minor = int(parts[1]) + 1 if len(parts) > 1 else 1
        return f"v{major}.{minor}-pending"
    except ValueError:
        return f"{current_version}-pending"


@router.get(
    "/policy-config",
    response_model=List[PolicyParameterItem],
    summary="Lấy danh sách tham số cấu hình chính sách hệ thống",
    description="Chỉ dành cho Quản trị Hệ thống (System Admin). Trả về danh sách các tham số chính sách hiện hành.",
)
async def get_policy_configs(
    current_user: dict = Depends(get_authenticated_user_info),
):
    """Lấy danh sách 6 tham số chính sách cốt lõi."""
    check_system_admin_permission(current_user)
    return [PolicyParameterItem(**p) for p in IN_MEMORY_POLICY_CONFIGS]


@router.post(
    "/policy-config",
    response_model=UpdatePolicyConfigResponse,
    summary="Gửi yêu cầu thay đổi tham số chính sách (Chờ Compliance duyệt)",
    description="Tạo phiên bản mới với trạng thái 'pending_approval' và gửi yêu cầu tới Compliance để phê duyệt.",
)
async def update_policy_config(
    payload: UpdatePolicyConfigRequest,
    current_user: dict = Depends(get_authenticated_user_info),
):
    """Cập nhật đề xuất tham số chính sách sang trạng thái chờ duyệt."""
    check_system_admin_permission(current_user)

    target_param = None
    for p in IN_MEMORY_POLICY_CONFIGS:
        if p["parameter_key"] == payload.parameter_key:
            target_param = p
            break

    if not target_param:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Không tìm thấy tham số chính sách với key '{payload.parameter_key}'.",
        )

    target_param["status"] = "pending_approval"
    target_param["version"] = _increment_pending_version(target_param["version"])
    target_param["pending_value"] = payload.new_value.strip()
    target_param["pending_reason"] = payload.reason.strip()
    target_param["submitted_by"] = current_user.get("username", "system_admin")
    target_param["last_updated"] = datetime.now().strftime("%d/%m/%Y %H:%M")

    return UpdatePolicyConfigResponse(
        message="Yêu cầu thay đổi đã được gửi đến Compliance để phê duyệt",
        status="pending_approval",
        parameter_key=payload.parameter_key,
        new_value=payload.new_value.strip(),
        reason=payload.reason.strip(),
        parameter=PolicyParameterItem(**target_param),
    )


# ==============================================================================
# 8. ENDPOINT CHUYỂN TIẾP SANG NHÂN VIÊN (HANDOFF REQUEST - FR-15)
# ==============================================================================
VALID_HANDOFF_REASONS = {
    "customer_requested",
    "ai_uncertain",
    "out_of_scope",
    "fraud_related",
}
IN_MEMORY_HANDOFF_REQUESTS: List[dict] = []


@router.post(
    "/handoff",
    response_model=HandoffResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Tạo yêu cầu chuyển tiếp sang nhân viên hỗ trợ (FR-15)",
    description="Tạo ticket mới trong bảng handoff_requests và trả về mã request_id cùng thời gian phản hồi dự kiến.",
)
async def create_handoff_request(
    payload: HandoffCreateRequest,
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Tạo yêu cầu chuyển tiếp cuộc trò chuyện từ AI sang nhân viên ngân hàng."""
    reason = payload.reason.strip() if payload.reason else "customer_requested"
    if reason not in VALID_HANDOFF_REASONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                f"Lý do '{reason}' không hợp lệ. Chỉ chấp nhận: "
                "customer_requested, ai_uncertain, out_of_scope, fraud_related."
            ),
        )

    priority = (
        "urgent"
        if reason == "fraud_related"
        else "high"
        if reason in ("ai_uncertain", "out_of_scope")
        else "medium"
    )
    estimated_response = "15 phút"
    now = datetime.utcnow()
    username = current_user.get("username", "customer")
    customer_name = (
        "Nguyễn Minh Anh"
        if username == "customer"
        else "Trần Văn Bình"
        if username == "customer2"
        else username
    )
    uid = current_user.get("user_id")

    # Tạo mã ticket duy nhất (VD: HND-8092, HND-8093...)
    ticket_seq = 8092 + len(IN_MEMORY_HANDOFF_REQUESTS)
    request_id = f"HND-{ticket_seq}"

    if db is not None:
        try:
            user_stmt = select(User).where(User.username == username)
            user_res = await asyncio.wait_for(db.execute(user_stmt), timeout=2.0)
            db_user = user_res.scalar_one_or_none()
            if db_user:
                uid = db_user.id
                customer_name = db_user.full_name

            # Lấy số lượng ticket hiện có trong DB để sinh mã tăng dần không trùng
            count_res = await asyncio.wait_for(
                db.execute(select(func.count(HandoffRequest.id))), timeout=2.0
            )
            db_count = count_res.scalar_one() or 0
            request_id = f"HND-{8092 + int(db_count)}"

            new_ticket = HandoffRequest(
                request_id=request_id,
                user_id=uid,
                username=username,
                customer_name=customer_name,
                reason=reason,
                priority=priority,
                status="new",
                context=payload.context.strip(),
                estimated_response=estimated_response,
                created_at=now,
                updated_at=now,
            )
            db.add(new_ticket)
            await asyncio.wait_for(db.commit(), timeout=2.0)
            await asyncio.wait_for(db.refresh(new_ticket), timeout=2.0)

            return HandoffResponse(
                request_id=new_ticket.request_id,
                status=new_ticket.status,
                reason=new_ticket.reason,
                priority=new_ticket.priority,
                estimated_response=new_ticket.estimated_response,
                message=f"Đã ghi nhận yêu cầu. Mã ticket: {new_ticket.request_id}. Nhân viên sẽ liên hệ trong vòng {estimated_response}.",
                created_at=new_ticket.created_at.isoformat(),
            )
        except Exception as db_err:
            print(f"[handoff] Lỗi lưu PostgreSQL ({db_err}), chuyển sang in-memory fallback.")
            try:
                await db.rollback()
            except Exception:
                pass

    mem_ticket = {
        "request_id": request_id,
        "username": username,
        "customer_name": customer_name,
        "reason": reason,
        "priority": priority,
        "status": "new",
        "context": payload.context.strip(),
        "estimated_response": estimated_response,
        "created_at": now.isoformat(),
    }
    IN_MEMORY_HANDOFF_REQUESTS.append(mem_ticket)

    return HandoffResponse(
        request_id=request_id,
        status="new",
        reason=reason,
        priority=priority,
        estimated_response=estimated_response,
        message=f"Đã ghi nhận yêu cầu. Mã ticket: {request_id}. Nhân viên sẽ liên hệ trong vòng {estimated_response}.",
        created_at=now.isoformat(),
    )


# ==============================================================================
# 9. ENDPOINT ĐÁNH GIÁ HÀI LÒNG CSAT (FR-16)
# ==============================================================================
IN_MEMORY_CHAT_FEEDBACK: List[dict] = []


async def _flag_audit_log_for_compliance(
    username: str,
    comment_reason: str,
    user_message: Optional[str],
    ai_response: Optional[str],
    db: Optional[AsyncSession],
) -> None:
    """Tự động đánh dấu hội thoại vào danh sách 'Cần review' của Compliance khi khách báo 'Sai số liệu'."""
    note_entry = f"{datetime.now().strftime('%d/%m %H:%M')} (CSAT Auto-Flag): Khách hàng báo cáo '{comment_reason}'."
    customer_name = (
        "Nguyễn Minh Anh"
        if username == "customer"
        else "Trần Văn Bình"
        if username == "customer2"
        else username
    )
    cust_id = "CUST-10493" if username == "customer2" else "CUST-10492"
    acc_num = "1049283742" if username == "customer2" else "1049283741"

    # 1. Cập nhật trong PostgreSQL nếu khả dụng
    if db is not None:
        try:
            stmt = select(ChatAuditLog).where(ChatAuditLog.username == username)
            if ai_response:
                stmt = stmt.where(ChatAuditLog.ai_response == ai_response)
            stmt = stmt.order_by(ChatAuditLog.created_at.desc(), ChatAuditLog.id.desc()).limit(1)
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            target = res.scalar_one_or_none()

            if target:
                target.status = "needs_review"
                notes_list: List[str] = []
                if target.notes_json:
                    try:
                        notes_list = json.loads(target.notes_json)
                    except Exception:
                        notes_list = []
                notes_list.append(note_entry)
                target.notes_json = json.dumps(notes_list, ensure_ascii=False)
            else:
                new_audit = ChatAuditLog(
                    username=username,
                    customer_name=customer_name,
                    customer_id=cust_id,
                    account_number=acc_num,
                    user_message=user_message or "(Phản hồi được khách hàng đánh giá CSAT)",
                    ai_response=ai_response or "(Nội dung câu trả lời AI)",
                    intent="csat_flagged",
                    intent_label="CSAT Sai số liệu",
                    tool_calls=None,
                    tool_data=None,
                    guardrails_triggered=json.dumps(["csat_numeric_report"], ensure_ascii=False),
                    model_version="ai-service",
                    prompt_version="system-prompt-customer-v3.2",
                    status="needs_review",
                    notes_json=json.dumps([note_entry], ensure_ascii=False),
                    reviewed_by=None,
                    timestamp=datetime.now().strftime("%Y-%m-%d %H:%M"),
                )
                db.add(new_audit)
            return
        except Exception as db_err:
            print(f"[csat] Lỗi gắn cờ audit log PostgreSQL ({db_err}), cập nhật in-memory.")

    # 2. Cập nhật trong IN_MEMORY_AUDIT_LOGS fallback
    matched_mem = None
    if ai_response:
        for item in reversed(IN_MEMORY_AUDIT_LOGS):
            if item.get("ai_response") == ai_response:
                matched_mem = item
                break

    if matched_mem:
        matched_mem["status"] = "needs_review"
        matched_mem.setdefault("notes", []).append(note_entry)
    else:
        next_id = max([item["id"] for item in IN_MEMORY_AUDIT_LOGS], default=0) + 1
        IN_MEMORY_AUDIT_LOGS.append(
            {
                "id": next_id,
                "customer_name": customer_name,
                "customer_id": cust_id,
                "account_number": acc_num,
                "user_message": user_message or "(Phản hồi được khách hàng đánh giá CSAT)",
                "ai_response": ai_response or "(Nội dung câu trả lời AI)",
                "intent": "csat_flagged",
                "intent_label": "CSAT Sai số liệu",
                "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M"),
                "status": "needs_review",
                "model_version": "ai-service",
                "prompt_version": "system-prompt-customer-v3.2",
                "tool_calls": None,
                "tool_data": None,
                "guardrails_triggered": ["csat_numeric_report"],
                "notes": [note_entry],
                "reviewed_by": None,
            }
        )


@router.post(
    "/csat",
    response_model=CSATFeedbackResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Gửi đánh giá CSAT cho câu trả lời AI (FR-16)",
    description="Lưu điểm đánh giá (1-5) và nhận xét vào bảng chat_feedback. Nếu lý do là 'Sai số liệu', tự động đẩy vào danh sách Cần review của Compliance.",
)
async def submit_csat_feedback(
    payload: CSATFeedbackRequest,
    current_user: dict = Depends(get_authenticated_user_info),
    db: AsyncSession = Depends(get_db),
):
    """Lưu đánh giá CSAT và tự động gắn cờ Compliance nếu sai số liệu."""
    now = datetime.utcnow()
    username = current_user.get("username", "customer")
    uid = current_user.get("user_id")
    comment_clean = payload.comment.strip() if payload.comment else None
    is_numeric_error = bool(comment_clean and "sai số liệu" in comment_clean.lower())

    if db is not None:
        try:
            user_stmt = select(User.id).where(User.username == username)
            user_res = await asyncio.wait_for(db.execute(user_stmt), timeout=2.0)
            db_uid = user_res.scalar_one_or_none()
            if db_uid:
                uid = db_uid

            feedback_row = ChatFeedback(
                message_id=payload.message_id.strip(),
                user_id=uid,
                username=username,
                score=payload.score,
                comment=comment_clean,
                flagged_for_review=is_numeric_error,
                created_at=now,
            )
            db.add(feedback_row)

            if is_numeric_error:
                await _flag_audit_log_for_compliance(
                    username=username,
                    comment_reason=comment_clean or "Sai số liệu",
                    user_message=payload.user_message,
                    ai_response=payload.ai_response,
                    db=db,
                )

            await asyncio.wait_for(db.commit(), timeout=2.0)
            await asyncio.wait_for(db.refresh(feedback_row), timeout=2.0)

            return CSATFeedbackResponse(
                id=feedback_row.id,
                message_id=feedback_row.message_id,
                score=feedback_row.score,
                comment=feedback_row.comment,
                flagged_for_review=feedback_row.flagged_for_review,
                message=(
                    "Đã ghi nhận đánh giá và chuyển hội thoại vào danh sách Cần review của Compliance."
                    if is_numeric_error
                    else "Cảm ơn bạn đã đánh giá phản hồi của Trợ lý AI!"
                ),
                created_at=feedback_row.created_at.isoformat(),
            )
        except Exception as db_err:
            print(f"[csat] Lỗi lưu PostgreSQL ({db_err}), chuyển sang in-memory fallback.")
            try:
                await db.rollback()
            except Exception:
                pass

    if is_numeric_error:
        await _flag_audit_log_for_compliance(
            username=username,
            comment_reason=comment_clean or "Sai số liệu",
            user_message=payload.user_message,
            ai_response=payload.ai_response,
            db=None,
        )

    next_id = len(IN_MEMORY_CHAT_FEEDBACK) + 1
    mem_feedback = {
        "id": next_id,
        "message_id": payload.message_id.strip(),
        "username": username,
        "score": payload.score,
        "comment": comment_clean,
        "flagged_for_review": is_numeric_error,
        "created_at": now.isoformat(),
    }
    IN_MEMORY_CHAT_FEEDBACK.append(mem_feedback)

    return CSATFeedbackResponse(
        id=next_id,
        message_id=payload.message_id.strip(),
        score=payload.score,
        comment=comment_clean,
        flagged_for_review=is_numeric_error,
        message=(
            "Đã ghi nhận đánh giá và chuyển hội thoại vào danh sách Cần review của Compliance."
            if is_numeric_error
            else "Cảm ơn bạn đã đánh giá phản hồi của Trợ lý AI!"
        ),
        created_at=now.isoformat(),
    )


# ==============================================================================
# 10. ENDPOINTS KHO TRI THỨC RAG (KNOWLEDGE BASE & PGVECTOR SEARCH)
# ==============================================================================
VALID_KB_STATUSES = {"draft", "published", "retired"}

DEFAULT_KNOWLEDGE_DOCS_SEED = [
    {
        "id": 1,
        "title": "Lãi suất cho vay cá nhân và vay tiêu dùng VietDigiBank",
        "content": (
            "Lãi suất cho vay tiêu dùng tín chấp và vay mua sắm tại VietDigiBank hiện áp dụng mức ưu đãi "
            "tham khảo 8.5%/năm cố định trong 12 tháng đầu, sau đó thả nổi theo biên độ +3.5%/năm. "
            "Hạn mức vay tối đa 500.000.000 VND, kỳ hạn linh hoạt từ 12 đến 60 tháng. "
            "Điều kiện thẩm định yêu cầu tỷ lệ nghĩa vụ trả nợ trên thu nhập (DTI) an toàn không vượt quá 50%."
        ),
        "status": "published",
        "version": "v2.1",
        "created_at": "2026-11-01T09:00:00",
    },
    {
        "id": 2,
        "title": "Lãi suất tiền gửi tiết kiệm trực tuyến và Chứng chỉ tiền gửi",
        "content": (
            "Tiết kiệm trực tuyến trên ứng dụng VietDigiBank hưởng lãi suất cộng thêm 0.3%/năm so với tại quầy: "
            "kỳ hạn 1-3 tháng là 3.8%/năm, kỳ hạn 6 tháng là 5.2%/năm, kỳ hạn 12 tháng là 6.1%/năm. "
            "Chứng chỉ tiền gửi Lộc Phát kỳ hạn 12 tháng có mức lãi suất tham khảo 6.8%/năm, số tiền gửi tối thiểu 10.000.000 VND. "
            "Số tiền gửi tiết kiệm online tối thiểu chỉ từ 1.000.000 VND."
        ),
        "status": "published",
        "version": "v2.0",
        "created_at": "2026-11-02T10:00:00",
    },
    {
        "id": 3,
        "title": "Biểu phí chuyển khoản và phí quản lý tài khoản thanh toán",
        "content": (
            "VietDigiBank áp dụng chính sách miễn 100% phí chuyển tiền nội bộ và chuyển nhanh liên ngân hàng Napas 24/7 "
            "trên ứng dụng di động và Internet Banking với mức phí 0 VND. "
            "Phí quản lý tài khoản thanh toán là 0 VND/tháng khi khách hàng duy trì số dư bình quân từ 2.000.000 VND trở lên "
            "(hoặc 11.000 VND/tháng nếu số dư bình quân dưới ngưỡng). Phí biến động số dư qua Push App là miễn phí."
        ),
        "status": "published",
        "version": "v1.8",
        "created_at": "2026-11-03T11:00:00",
    },
    {
        "id": 4,
        "title": "Hạn mức giao dịch chuyển tiền và quy định xác thực sinh trắc học",
        "content": (
            "Hạn mức chuyển khoản trực tuyến mặc định cho tài khoản chuẩn là 100.000.000 VND/lần và 500.000.000 VND/ngày "
            "(tối đa 2.000.000.000 VND/ngày đối với khách hàng Priority đã nâng hạn mức). "
            "Theo quy định xác thực sinh trắc học (Quyết định 2345), mọi giao dịch chuyển tiền từ 10.000.000 VND trở lên "
            "hoặc tổng giá trị giao dịch cộng dồn trong ngày vượt 20.000.000 VND bắt buộc xác thực khuôn mặt CCCD gắn chip kết hợp Smart OTP."
        ),
        "status": "published",
        "version": "v3.0",
        "created_at": "2026-11-04T14:00:00",
    },
    {
        "id": 5,
        "title": "Điều khoản sử dụng thẻ ghi nợ và FAQ khóa thẻ khẩn cấp",
        "content": (
            "Khách hàng được miễn phí phát hành lần đầu thẻ ghi nợ nội địa VietDigiBank và thẻ ảo phi vật lý. "
            "Điều khoản bảo mật yêu cầu không chia sẻ mã PIN, số CVV hoặc mã Smart OTP cho bất kỳ ai. "
            "Trong trường hợp nghi ngờ mất thẻ hoặc lộ thông tin, khách hàng có thể khóa thẻ tạm thời ngay lập tức 24/7 "
            "tại mục Quản lý thẻ trên ứng dụng hoặc gọi tổng đài khẩn cấp 1900 8888."
        ),
        "status": "published",
        "version": "v1.5",
        "created_at": "2026-11-05T16:00:00",
    },
]

IN_MEMORY_KNOWLEDGE_DOCS: List[dict] = []


def _ensure_in_memory_kb_docs() -> List[dict]:
    """Khởi tạo vector embedding 384 chiều cho dữ liệu tri thức fallback nếu chưa có."""
    if not IN_MEMORY_KNOWLEDGE_DOCS:
        for item in DEFAULT_KNOWLEDGE_DOCS_SEED:
            doc_copy = dict(item)
            doc_copy["embedding"] = generate_embedding(f"{item['title']}\n{item['content']}")
            IN_MEMORY_KNOWLEDGE_DOCS.append(doc_copy)
    return IN_MEMORY_KNOWLEDGE_DOCS


def _authorize_kb_writer(
    authorization: Optional[str],
    x_service_key: Optional[str],
) -> None:
    """Xác thực quyền tải lên tài liệu Knowledge Base (Staff JWT hoặc X-Service-Key)."""
    if x_service_key and x_service_key == settings.SECRET_KEY:
        return
    if authorization and authorization.lower().startswith("bearer "):
        token_val = authorization.split(" ", 1)[1].strip()
        decoded = decode_access_token(token_val)
        if decoded and "sub" in decoded:
            role_str = str(decoded.get("role", "customer"))
            roles = [r.strip() for r in role_str.split(",") if r.strip()]
            if roles == ["customer"]:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Chỉ cán bộ quản trị hoặc bộ phận tri thức mới có quyền tải lên tài liệu.",
                )
            return
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Yêu cầu JWT Bearer Token hợp lệ hoặc X-Service-Key để tải lên tài liệu Knowledge Base.",
    )


@router.post(
    "/knowledge-base",
    response_model=KnowledgeDocumentResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Tải lên tài liệu tri thức RAG và sinh Vector Embedding",
    description=(
        "Nhận title, content, status (mặc định draft), sinh vector embedding 384 chiều "
        "bằng sentence-transformers (all-MiniLM-L6-v2) và lưu vào bảng knowledge_documents."
    ),
)
async def upload_knowledge_document(
    payload: KnowledgeDocumentCreate,
    authorization: Optional[str] = Header(default=None),
    x_service_key: Optional[str] = Header(default=None, alias="X-Service-Key"),
    db: AsyncSession = Depends(get_db),
):
    _authorize_kb_writer(authorization, x_service_key)

    status_val = payload.status.strip().lower()
    if status_val not in VALID_KB_STATUSES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trạng thái tài liệu không hợp lệ (chỉ chấp nhận: draft, published, retired).",
        )

    title_clean = payload.title.strip()
    content_clean = payload.content.strip()
    version_clean = payload.version.strip() or "v1.0"
    embedding_vec = generate_embedding(f"{title_clean}\n{content_clean}")
    now = datetime.now()

    if db is not None:
        try:
            new_doc = KnowledgeDocument(
                title=title_clean,
                content=content_clean,
                embedding=embedding_vec,
                status=status_val,
                version=version_clean,
                created_at=now,
            )
            db.add(new_doc)
            await asyncio.wait_for(db.commit(), timeout=2.0)
            await asyncio.wait_for(db.refresh(new_doc), timeout=2.0)
            return KnowledgeDocumentResponse(
                id=new_doc.id,
                title=new_doc.title,
                content=new_doc.content,
                status=new_doc.status,
                version=new_doc.version,
                embedding_dim=len(embedding_vec) or EMBEDDING_DIM,
                created_at=new_doc.created_at.isoformat(),
            )
        except Exception as db_err:
            print(f"[knowledge-base] Lỗi ghi PostgreSQL ({db_err}), chuyển sang in-memory fallback.")
            try:
                await db.rollback()
            except Exception:
                pass

    kb_list = _ensure_in_memory_kb_docs()
    next_id = max([d["id"] for d in kb_list], default=0) + 1
    mem_doc = {
        "id": next_id,
        "title": title_clean,
        "content": content_clean,
        "embedding": embedding_vec,
        "status": status_val,
        "version": version_clean,
        "created_at": now.isoformat(),
    }
    kb_list.append(mem_doc)
    return KnowledgeDocumentResponse(
        id=next_id,
        title=title_clean,
        content=content_clean,
        status=status_val,
        version=version_clean,
        embedding_dim=len(embedding_vec) or EMBEDDING_DIM,
        created_at=mem_doc["created_at"],
    )


@router.get(
    "/knowledge-base",
    response_model=List[KnowledgeDocumentResponse],
    summary="Lấy danh sách tài liệu tri thức RAG",
    description="Trả về danh sách tài liệu trong kho tri thức (hỗ trợ lọc theo status).",
)
async def list_knowledge_documents(
    status_filter: Optional[str] = Query(
        default=None, alias="status", description="Lọc theo trạng thái: draft | published | retired"
    ),
    limit: int = Query(default=50, ge=1, le=200),
    db: AsyncSession = Depends(get_db),
):
    normalized_status = status_filter.strip().lower() if status_filter else None
    if normalized_status and normalized_status not in VALID_KB_STATUSES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Tham số status phải thuộc: draft, published hoặc retired.",
        )

    if db is not None:
        try:
            stmt = select(KnowledgeDocument).order_by(KnowledgeDocument.id.desc()).limit(limit)
            if normalized_status:
                stmt = stmt.where(KnowledgeDocument.status == normalized_status)
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            rows = res.scalars().all()
            if rows:
                return [
                    KnowledgeDocumentResponse(
                        id=row.id,
                        title=row.title,
                        content=row.content,
                        status=row.status,
                        version=row.version,
                        embedding_dim=len(row.embedding) if row.embedding else EMBEDDING_DIM,
                        created_at=row.created_at.isoformat() if row.created_at else datetime.now().isoformat(),
                    )
                    for row in rows
                ]
        except Exception as db_err:
            print(f"[knowledge-base] Lỗi đọc PostgreSQL ({db_err}), dùng in-memory fallback.")

    kb_list = _ensure_in_memory_kb_docs()
    filtered = [
        d for d in kb_list if (not normalized_status or d["status"] == normalized_status)
    ]
    filtered = sorted(filtered, key=lambda x: x["id"], reverse=True)[:limit]
    return [
        KnowledgeDocumentResponse(
            id=d["id"],
            title=d["title"],
            content=d["content"],
            status=d["status"],
            version=d["version"],
            embedding_dim=len(d.get("embedding") or []) or EMBEDDING_DIM,
            created_at=d["created_at"],
        )
        for d in filtered
    ]


@router.post(
    "/knowledge-base/search",
    response_model=List[KnowledgeSearchResult],
    summary="Tìm kiếm ngữ nghĩa RAG theo độ tương đồng vector (pgvector)",
    description="Truy vấn Top K tài liệu đã xuất bản (published) tương đồng nhất với câu hỏi.",
)
async def search_knowledge_documents(
    payload: KnowledgeSearchRequest,
    db: AsyncSession = Depends(get_db),
):
    query_text = payload.query.strip()
    query_vec = (
        payload.embedding
        if payload.embedding and len(payload.embedding) == EMBEDDING_DIM
        else generate_embedding(query_text)
    )
    top_k = payload.top_k

    if db is not None:
        try:
            # Nếu pgvector hỗ trợ cosine_distance trên cột Vector, sắp xếp trực tiếp trong Postgres
            if hasattr(KnowledgeDocument.embedding.type, "cosine_distance") or hasattr(
                KnowledgeDocument.embedding, "cosine_distance"
            ):
                try:
                    distance_expr = KnowledgeDocument.embedding.cosine_distance(query_vec)
                    stmt = (
                        select(KnowledgeDocument, (1.0 - distance_expr).label("similarity"))
                        .where(KnowledgeDocument.status == "published")
                        .order_by(distance_expr.asc())
                        .limit(top_k)
                    )
                    res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
                    pg_rows = res.all()
                    if pg_rows:
                        return [
                            KnowledgeSearchResult(
                                id=doc.id,
                                title=doc.title,
                                content=doc.content,
                                version=doc.version,
                                status=doc.status,
                                similarity=round(float(sim or 0.0), 4),
                            )
                            for doc, sim in pg_rows
                        ]
                except Exception:
                    pass

            # Fallback trong DB: đọc các bản ghi published và xếp hạng cosine similarity
            stmt = select(KnowledgeDocument).where(KnowledgeDocument.status == "published")
            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            docs = res.scalars().all()
            if docs:
                scored = []
                for doc in docs:
                    doc_vec = doc.embedding or generate_embedding(f"{doc.title}\n{doc.content}")
                    sim = cosine_similarity(query_vec, list(doc_vec))
                    scored.append((sim, doc))
                scored.sort(key=lambda item: item[0], reverse=True)
                return [
                    KnowledgeSearchResult(
                        id=doc.id,
                        title=doc.title,
                        content=doc.content,
                        version=doc.version,
                        status=doc.status,
                        similarity=round(float(sim), 4),
                    )
                    for sim, doc in scored[:top_k]
                ]
        except Exception as db_err:
            print(f"[knowledge-base/search] Lỗi tìm kiếm PostgreSQL ({db_err}), dùng in-memory fallback.")

    kb_list = _ensure_in_memory_kb_docs()
    published_docs = [d for d in kb_list if d.get("status") == "published"]
    scored_mem = []
    for doc in published_docs:
        doc_vec = doc.get("embedding") or generate_embedding(f"{doc['title']}\n{doc['content']}")
        sim = cosine_similarity(query_vec, doc_vec)
        scored_mem.append((sim, doc))
    scored_mem.sort(key=lambda item: item[0], reverse=True)

    return [
        KnowledgeSearchResult(
            id=doc["id"],
            title=doc["title"],
            content=doc["content"],
            version=doc["version"],
            status=doc["status"],
            similarity=round(float(sim), 4),
        )
        for sim, doc in scored_mem[:top_k]
    ]







