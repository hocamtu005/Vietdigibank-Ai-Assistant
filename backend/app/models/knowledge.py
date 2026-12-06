import json
from datetime import datetime
from typing import Any, List, Optional
from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.types import UserDefinedType

from app.core.database import Base

try:
    from pgvector.sqlalchemy import Vector as PgVectorType
except ImportError:  # Fallback kiểu Vector(384) khi chưa cài gói pgvector python

    class PgVectorType(UserDefinedType):
        """Kiểu cột pgvector VECTOR(dim) tương thích SQLAlchemy."""

        cache_ok = True

        def __init__(self, dim: int = 384):
            self.dim = dim

        def get_col_spec(self, **kw: Any) -> str:
            return f"VECTOR({self.dim})"

        def bind_processor(self, dialect: Any):
            def process(value: Optional[List[float]]) -> Optional[str]:
                if value is None:
                    return None
                return "[" + ",".join(str(float(x)) for x in value) + "]"

            return process

        def result_processor(self, dialect: Any, coltype: Any):
            def process(value: Any) -> Optional[List[float]]:
                if value is None:
                    return None
                if isinstance(value, list):
                    return [float(x) for x in value]
                if isinstance(value, str):
                    cleaned = value.strip()
                    if cleaned.startswith("[") and cleaned.endswith("]"):
                        return json.loads(cleaned)
                return None

            return process


class KnowledgeDocument(Base):
    """Bảng lưu trữ tài liệu tri thức RAG và vector embedding 384 chiều (pgvector)."""

    __tablename__ = "knowledge_documents"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    embedding: Mapped[Optional[List[float]]] = mapped_column(
        PgVectorType(384), nullable=True
    )
    # status: draft | published | retired
    status: Mapped[str] = mapped_column(
        String(30), default="draft", nullable=False, index=True
    )
    version: Mapped[str] = mapped_column(String(30), default="v1.0", nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )

    def __repr__(self) -> str:
        return f"<KnowledgeDocument id={self.id} title='{self.title}' status='{self.status}' version='{self.version}'>"
