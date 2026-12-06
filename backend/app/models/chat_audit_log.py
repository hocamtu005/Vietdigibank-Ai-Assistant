from datetime import datetime
from typing import Optional
from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class ChatAuditLog(Base):
    """Bảng lưu trữ nhật ký kiểm toán hội thoại AI (Chat Audit Log)."""

    __tablename__ = "chat_audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    username: Mapped[Optional[str]] = mapped_column(String(50), index=True, nullable=True)
    customer_name: Mapped[str] = mapped_column(String(100), nullable=False)
    customer_id: Mapped[Optional[str]] = mapped_column(String(50), nullable=True, index=True)
    account_number: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)

    user_message: Mapped[str] = mapped_column(Text, nullable=False)
    ai_response: Mapped[str] = mapped_column(Text, nullable=False)
    intent: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    intent_label: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)

    tool_calls: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    tool_data: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    guardrails_triggered: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    model_version: Mapped[str] = mapped_column(String(100), nullable=False)
    prompt_version: Mapped[str] = mapped_column(String(100), nullable=False)
    status: Mapped[str] = mapped_column(
        String(30), default="needs_review", nullable=False, index=True
    )

    notes_json: Mapped[Optional[str]] = mapped_column(Text, default="[]", nullable=True)
    reviewed_by: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    timestamp: Mapped[str] = mapped_column(String(50), nullable=False)

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False, index=True
    )

    def __repr__(self) -> str:
        return f"<ChatAuditLog id={self.id} intent='{self.intent}' status='{self.status}'>"
