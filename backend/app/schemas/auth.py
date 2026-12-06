from typing import Optional
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    """Schema dữ liệu đầu vào cho yêu cầu đăng nhập."""

    username: str = Field(..., description="Tên đăng nhập")
    password: str = Field(..., description="Mật khẩu")


class Token(BaseModel):
    """Schema trả về JWT Access Token sau khi xác thực thành công."""

    access_token: str
    token_type: str = "bearer"
    role: str = Field(..., description="Vai trò của người dùng (customer, ops, compliance, system_admin)")
    expires_in: Optional[int] = Field(default=900, description="Thời gian hiệu lực tính bằng giây")


class LoginResponse(Token):
    """Schema phản hồi đăng nhập bao gồm token và thông tin người dùng."""

    username: str
    full_name: str
    email: str


class TokenPayload(BaseModel):
    """Schema dữ liệu bóc tách bên trong JWT Token."""

    sub: Optional[str] = None
    role: Optional[str] = None
    exp: Optional[int] = None
