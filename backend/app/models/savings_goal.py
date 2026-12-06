from datetime import datetime, date
from typing import TYPE_CHECKING, Optional
from decimal import Decimal
from sqlalchemy import DateTime, Date, ForeignKey, Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.models.user import User


class SavingsGoal(Base):
    """Bảng lưu trữ mục tiêu tiết kiệm của người dùng."""

    __tablename__ = "savings_goals"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    target_amount: Mapped[Decimal] = mapped_column(
        Numeric(18, 2), nullable=False
    )
    current_amount: Mapped[Decimal] = mapped_column(
        Numeric(18, 2), default=Decimal("0.00"), nullable=False
    )
    deadline: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    category: Mapped[Optional[str]] = mapped_column(String(50), default="general", nullable=True)
    status: Mapped[str] = mapped_column(String(30), default="in_progress", nullable=False)
    color: Mapped[Optional[str]] = mapped_column(String(20), default="#285C4D", nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    user: Mapped["User"] = relationship("User", back_populates="savings_goals")

    def __repr__(self) -> str:
        return f"<SavingsGoal id={self.id} name='{self.name}' target={self.target_amount} current={self.current_amount}>"
