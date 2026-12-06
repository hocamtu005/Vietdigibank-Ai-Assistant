"""Create knowledge_documents table with pgvector embedding(384)

Revision ID: 0001_knowledge_docs
Revises:
Create Date: 2026-12-02 16:40:00

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from app.models.knowledge import PgVectorType

revision: str = "0001_knowledge_docs"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Kích hoạt extension pgvector trong PostgreSQL
    op.execute("CREATE EXTENSION IF NOT EXISTS vector")

    op.create_table(
        "knowledge_documents",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("content", sa.Text(), nullable=False),
        sa.Column("embedding", PgVectorType(384), nullable=True),
        sa.Column(
            "status",
            sa.String(length=30),
            nullable=False,
            server_default="draft",
        ),
        sa.Column(
            "version",
            sa.String(length=30),
            nullable=False,
            server_default="v1.0",
        ),
        sa.Column(
            "created_at",
            sa.DateTime(),
            nullable=False,
            server_default=sa.text("NOW()"),
        ),
    )
    op.create_index(
        "ix_knowledge_documents_id", "knowledge_documents", ["id"], unique=False
    )
    op.create_index(
        "ix_knowledge_documents_title", "knowledge_documents", ["title"], unique=False
    )
    op.create_index(
        "ix_knowledge_documents_status", "knowledge_documents", ["status"], unique=False
    )


def downgrade() -> None:
    op.drop_index("ix_knowledge_documents_status", table_name="knowledge_documents")
    op.drop_index("ix_knowledge_documents_title", table_name="knowledge_documents")
    op.drop_index("ix_knowledge_documents_id", table_name="knowledge_documents")
    op.drop_table("knowledge_documents")
