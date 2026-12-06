from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.router import api_router

# 1. Khởi tạo FastAPI App
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Hệ thống Backend hỗ trợ Trợ lý AI Ngân hàng số VietDigiBank",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
)

# 2. Cấu hình CORS (Cross-Origin Resource Sharing) cho Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Đăng ký API Routers với prefix /api/v1
app.include_router(api_router, prefix=settings.API_V1_STR)


# 3. Endpoint Kiểm tra sức khỏe hệ thống (Health Check)
@app.get("/health", tags=["Health"])
async def health_check():
    """Kiểm tra tình trạng hoạt động của dịch vụ Backend."""
    return {"status": "ok"}


# 4. Root Endpoint
@app.get("/", tags=["Root"])
async def root():
    """Thông tin tổng quan về dịch vụ VietDigiBank AI Assistant."""
    return {
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs",
        "health": "/health",
    }
