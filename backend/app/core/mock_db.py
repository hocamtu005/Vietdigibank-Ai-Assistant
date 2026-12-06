"""In-memory Mock Database phục vụ thử nghiệm trước khi kết nối PostgreSQL thật."""

from typing import Dict, Optional
from datetime import datetime
from app.core.security import get_password_hash

# Khởi tạo sẵn password hash cho mật khẩu mặc định "123456"
DEFAULT_HASH = get_password_hash("123456")

# Dictionary mô phỏng bảng Users trong Database gồm 6 tài khoản mặc định
MOCK_USERS_DB: Dict[str, dict] = {
    "customer": {
        "id": 1,
        "username": "customer",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Nguyễn Minh Anh",
        "email": "minhanh.nguyen@email.com",
        "role": "customer",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
    "customer2": {
        "id": 2,
        "username": "customer2",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Trần Văn Bình",
        "email": "binh.tran@email.com",
        "role": "customer",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
    "ops": {
        "id": 3,
        "username": "ops",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Lê Thị Ops",
        "email": "ops@vietdigibank.com",
        "role": "ops",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
    "compliance": {
        "id": 4,
        "username": "compliance",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Phạm Văn Compliance",
        "email": "compliance@vietdigibank.com",
        "role": "compliance",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
    "admin": {
        "id": 5,
        "username": "admin",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Hoàng Thị System Admin",
        "email": "admin@vietdigibank.com",
        "role": "system_admin",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
    "superadmin": {
        "id": 6,
        "username": "superadmin",
        "hashed_password": DEFAULT_HASH,
        "full_name": "Nguyễn Văn Super",
        "email": "super@vietdigibank.com",
        "role": "ops,compliance,system_admin",
        "is_active": True,
        "created_at": datetime(2026, 1, 1, 8, 0, 0),
        "updated_at": datetime(2026, 1, 1, 8, 0, 0),
    },
}


def get_mock_user_by_username(username: str) -> Optional[dict]:
    """Tìm kiếm user theo username từ Mock Database."""
    return MOCK_USERS_DB.get(username.strip())
