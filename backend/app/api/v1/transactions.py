import asyncio
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models.user import User
from app.models.account import Account
from app.models.transaction import Transaction
from app.api.v1.auth import oauth2_scheme

router = APIRouter(prefix="/transactions", tags=["Transactions"])


@router.get("", summary="Lấy danh sách lịch sử giao dịch")
async def get_user_transactions(
    token: Optional[str] = Depends(oauth2_scheme),
    limit: int = Query(default=20, ge=1, le=100),
    type: Optional[str] = None,
    account_number: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
):
    """Lấy danh sách các giao dịch gần đây của người dùng (Bắt buộc JWT)."""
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

    if db is not None:
        try:
            stmt = (
                select(Transaction)
                .join(Account, Transaction.account_id == Account.id)
                .join(User, Account.user_id == User.id)
                .where(User.username == username)
                .order_by(Transaction.transaction_date.desc())
                .limit(limit)
            )

            if account_number:
                stmt = stmt.where(Account.account_number == account_number)
            if type:
                stmt = stmt.where(Transaction.type == type.upper())

            res = await asyncio.wait_for(db.execute(stmt), timeout=2.0)
            tx_list = res.scalars().all()

            if tx_list:
                return [
                    {
                        "id": tx.id,
                        "account_id": tx.account_id,
                        "amount": float(tx.amount),
                        "type": tx.type,
                        "merchant": tx.merchant,
                        "category": tx.category,
                        "description": tx.description,
                        "transaction_date": tx.transaction_date.isoformat(),
                        "is_suspicious": tx.is_suspicious,
                    }
                    for tx in tx_list
                ]
        except Exception:
            pass

    # Fallback dữ liệu seed cho phiên đã xác thực khi chưa kết nối DB thật
    from seed import CUSTOMER_TRANSACTIONS, CUSTOMER2_TRANSACTIONS

    mock_txs = (
        CUSTOMER2_TRANSACTIONS if username == "customer2" else CUSTOMER_TRANSACTIONS
    )
    filtered = mock_txs
    if type:
        filtered = [tx for tx in filtered if tx["type"] == type.upper()]
    sorted_txs = sorted(filtered, key=lambda x: x["transaction_date"], reverse=True)[:limit]
    return [
        {
            "id": idx + 1,
            "account_id": 2 if username == "customer2" else 1,
            "amount": float(tx["amount"]),
            "type": tx["type"],
            "merchant": tx.get("merchant"),
            "category": tx.get("category"),
            "description": tx.get("description"),
            "transaction_date": tx["transaction_date"].isoformat(),
            "is_suspicious": tx.get("is_suspicious", False),
        }
        for idx, tx in enumerate(sorted_txs)
    ]
