from typing import List, Union
from pydantic import AnyHttpUrl, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Cấu hình toàn hệ thống sử dụng pydantic-settings."""

    # Thông tin dự án
    PROJECT_NAME: str = "VietDigiBank AI Assistant Backend"
    VERSION: str = "0.1.0"
    API_V1_STR: str = "/api/v1"

    # Cơ sở dữ liệu (PostgreSQL trong Docker)
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@db:5432/vietdigibank"

    # Cache & Task Queue (Redis trong Docker)
    REDIS_URL: str = "redis://redis:6379/0"

    # Bảo mật JWT
    SECRET_KEY: str = "vietdigibank-super-secret-key-change-in-production-2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 15

    # Cấu hình CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
    ]

    @property
    def ASYNC_DATABASE_URL(self) -> str:
        """Đảm bảo URL kết nối sử dụng asyncpg driver cho SQLAlchemy 2.0 async."""
        url = self.DATABASE_URL
        if url.startswith("postgresql://"):
            return url.replace("postgresql://", "postgresql+asyncpg://", 1)
        return url

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=True,
    )


settings = Settings()
