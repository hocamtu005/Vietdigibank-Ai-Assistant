from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

from app.core.config import settings

# 1. Biến DATABASE_URL trỏ đến PostgreSQL trong Docker (ví dụ: postgresql+asyncpg://postgres:postgres@db:5432/vietdigibank)
DATABASE_URL: str = settings.ASYNC_DATABASE_URL

# 2. Khởi tạo async engine cho PostgreSQL
engine = create_async_engine(
    DATABASE_URL,
    echo=False,
    future=True,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20,
)

# 3. Khởi tạo SessionLocal (AsyncSession)
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False,
)

# Alias SessionLocal theo chuẩn
SessionLocal = AsyncSessionLocal


# 4. Base class cho toàn bộ ORM Models theo chuẩn SQLAlchemy 2.0
class Base(DeclarativeBase):
    pass


# 5. Dependency Injection get_db()
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency injection cung cấp phiên làm việc cơ sở dữ liệu bất đồng bộ."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()
