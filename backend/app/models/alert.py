from datetime import datetime
from decimal import Decimal
from typing import Optional
from sqlalchemy import DateTime, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Alert(Base):
    """Bảng lưu trữ cảnh báo bất thường giao dịch (FR-05a) và cảnh báo ngân sách (FR-05b)."""

    __tablename__ = "alerts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[Optional[int]] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=True, index=True
    )
    account_id: Mapped[Optional[int]] = mapped_column(
        Integer, ForeignKey("accounts.id", ondelete="CASCADE"), nullable=True, index=True
    )
    transaction_id: Mapped[Optional[int]] = mapped_column(
        Integer, ForeignKey("transactions.id", ondelete="SET NULL"), nullable=True, index=True
    )
    # alert_type: anomaly_zscore | night_transaction | budget_80 | budget_100
    alert_type: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    # severity: high | medium | low
    severity: Mapped[str] = mapped_column(String(20), default="medium", nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    amount: Mapped[Optional[Decimal]] = mapped_column(Numeric(18, 2), nullable=True)
    category: Mapped[Optional[str]] = mapped_column(String(80), nullable=True)
    # status: new | processing | closed
    status: Mapped[str] = mapped_column(String(30), default="new", nullable=False, index=True)
    # Khóa chống trùng lặp để worker chạy định kỳ không tạo cảnh báo lặp lại
    dedup_key: Mapped[Optional[str]] = mapped_column(String(120), unique=True, nullable=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    def __repr__(self) -> str:
        return f"<Alert id={self.id} type='{self.alert_type}' severity='{self.severity}' status='{self.status}'>"
