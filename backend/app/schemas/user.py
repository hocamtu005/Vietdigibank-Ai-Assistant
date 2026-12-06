from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class UserBase(BaseModel):
    """Schema thuộc tính cơ bản của User."""

    username: str = Field(..., min_length=3, max_length=50, description="Tên đăng nhập")
    full_name: str = Field(..., min_length=1, max_length=100, description="Họ và tên")
    email: str = Field(
        ...,
        max_length=100,
        pattern=r"^[\w\.-]+@[\w\.-]+\.\w+$",
        description="Địa chỉ email hợp lệ",
    )
    role: str = Field(
        default="customer",
        description="customer | ops | compliance | system_admin | superadmin",
    )
    is_active: bool = True


class UserCreate(UserBase):
    """Schema tạo User mới (chứa mật khẩu thô để hash)."""

    password: str = Field(..., min_length=6, description="Mật khẩu khởi tạo")


class UserUpdate(BaseModel):
    """Schema cập nhật thông tin User."""

    full_name: Optional[str] = None
    email: Optional[str] = Field(
        default=None,
        max_length=100,
        pattern=r"^[\w\.-]+@[\w\.-]+\.\w+$",
    )
    role: Optional[str] = None
    is_active: Optional[bool] = None
    password: Optional[str] = None


class UserResponse(UserBase):
    """Schema trả về thông tin User (tuyệt đối không chứa hashed_password)."""

    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

