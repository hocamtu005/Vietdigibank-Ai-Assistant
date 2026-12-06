from datetime import datetime
from typing import Optional
from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class HandoffRequest(Base):
    """Bảng lưu trữ các yêu cầu chuyển tiếp sang nhân viên CSKH/Vận hành (FR-15)."""

    __tablename__ = "handoff_requests"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    request_id: Mapped[str] = mapped_column(
        String(30), unique=True, index=True, nullable=False
    )
    user_id: Mapped[Optional[int]] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    username: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    customer_name: Mapped[str] = mapped_column(String(100), nullable=False)
    # reason: customer_requested | ai_uncertain | out_of_scope | fraud_related
    reason: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    # priority: urgent | high | medium | low
    priority: Mapped[str] = mapped_column(String(20), default="medium", nullable=False)
    # status: new | processing | contacted | closed
    status: Mapped[str] = mapped_column(String(30), default="new", nullable=False, index=True)
    context: Mapped[str] = mapped_column(Text, nullable=False)
    estimated_response: Mapped[str] = mapped_column(
        String(100), default="15 phút", nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    def __repr__(self) -> str:
        return f"<HandoffRequest id={self.id} request_id='{self.request_id}' reason='{self.reason}' status='{self.status}'>"
