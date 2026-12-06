from datetime import datetime
from typing import TYPE_CHECKING, List
from decimal import Decimal
from sqlalchemy import DateTime, ForeignKey, Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.transaction import Transaction


class Account(Base):
    """Bảng lưu trữ tài khoản ngân hàng của khách hàng."""

    __tablename__ = "accounts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    account_number: Mapped[str] = mapped_column(
        String(30), unique=True, index=True, nullable=False
    )
    balance: Mapped[Decimal] = mapped_column(
        Numeric(18, 2), default=Decimal("0.00"), nullable=False
    )
    currency: Mapped[str] = mapped_column(String(10), default="VND", nullable=False)
    # type: PAYMENT (Thanh toán) | SAVINGS (Tiết kiệm) | CREDIT (Tín dụng)
    type: Mapped[str] = mapped_column(
        String(30), default="PAYMENT", nullable=False, index=True
    )
    # status: ACTIVE (Hoạt động) | LOCKED (Bị khóa) | DORMANT (Tạm ngưng)
    status: Mapped[str] = mapped_column(
        String(20), default="ACTIVE", nullable=False, index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    # Quan hệ N-1 với User
    user: Mapped["User"] = relationship("User", back_populates="accounts")

    # Quan hệ 1-N với Transaction
    transactions: Mapped[List["Transaction"]] = relationship(
        "Transaction", back_populates="account", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Account id={self.id} number='{self.account_number}' balance={self.balance} {self.currency}>"
