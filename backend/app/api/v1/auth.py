from datetime import timedelta
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Header
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.core.security import (
    create_access_token,
    decode_access_token,
    verify_password,
)
from app.core.mock_db import get_mock_user_by_username
from app.models.user import User
from app.schemas.auth import LoginRequest, LoginResponse, Token
from app.schemas.user import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/auth/login",
    auto_error=False,
)


async def authenticate_user(
    username: str,
    password: str,
    db: Optional[AsyncSession] = None,
) -> Optional[dict]:
    """Tìm kiếm và xác thực người dùng từ PostgreSQL hoặc Mock Database in-memory."""
    user_dict: Optional[dict] = None

    # 1. Ưu tiên tra cứu cơ sở dữ liệu PostgreSQL thật nếu phiên db khả dụng
    if db:
        try:
            stmt = select(User).where(User.username == username.strip())
            result = await db.execute(stmt)
            db_user = result.scalar_one_or_none()
            if db_user:
                user_dict = {
                    "id": db_user.id,
                    "username": db_user.username,
                    "hashed_password": db_user.hashed_password,
                    "full_name": db_user.full_name,
                    "email": db_user.email,
                    "role": db_user.role,
                    "is_active": db_user.is_active,
                    "created_at": db_user.created_at,
                    "updated_at": db_user.updated_at,
                }
        except Exception:
            # Khi DB chưa cấu hình hoặc chưa bật PostgreSQL container, chuyển sang fallback
            user_dict = None

    # 2. Fallback: Tra cứu từ Mock Database (In-Memory)
    if not user_dict:
        user_dict = get_mock_user_by_username(username)

    if not user_dict:
        return None

    # Kiểm tra mật khẩu băm
    if not verify_password(password, user_dict["hashed_password"]):
        return None

    if not user_dict.get("is_active", True):
        return None

    return user_dict


@router.post(
    "/login",
    response_model=LoginResponse,
    summary="Đăng nhập hệ thống & Cấp JWT Token",
    description="Nhận tên đăng nhập và mật khẩu. Trả về JWT token và vai trò người dùng (RBAC).",
)
async def login(
    payload: LoginRequest,
    db: AsyncSession = Depends(get_db),
):
    """Xác thực đăng nhập người dùng."""
    user = await authenticate_user(
        username=payload.username,
        password=payload.password,
        db=db,
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Tên đăng nhập hoặc mật khẩu không chính xác.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Thời hạn hiệu lực của Token
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    expires_in_seconds = int(access_token_expires.total_seconds())

    # Tạo JWT token mã hóa username, role và user_id
    token_payload = {
        "sub": user["username"],
        "user_id": user["id"],
        "role": user["role"],
        "email": user["email"],
    }
    access_token = create_access_token(
        data=token_payload,
        expires_delta=access_token_expires,
    )

    return LoginResponse(
        access_token=access_token,
        token_type="bearer",
        expires_in=expires_in_seconds,
        role=user["role"],
        username=user["username"],
        full_name=user["full_name"],
        email=user["email"],
    )


@router.get(
    "/me",
    summary="Lấy thông tin người dùng hiện tại từ Token",
    description="Giải mã Authorization Bearer token và trả về thông tin người dùng đang đăng nhập.",
)
async def get_current_user(token: Optional[str] = Depends(oauth2_scheme)):
    """Kiểm tra và lấy hồ sơ người dùng hiện tại."""
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Yêu cầu Bearer Token để xác thực.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token không hợp lệ hoặc đã hết hạn.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    username = payload["sub"]
    user = get_mock_user_by_username(username)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Không tìm thấy người dùng.",
        )

    return {
        "id": user["id"],
        "username": user["username"],
        "full_name": user["full_name"],
        "email": user["email"],
        "role": user["role"],
        "is_active": user["is_active"],
    }
