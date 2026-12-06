FROM python:3.11-slim

WORKDIR /app

# Cài đặt uv
RUN pip install uv

# Copy toàn bộ source code trước (bao gồm cả thư mục app và file __init__.py)
COPY . .

# Chạy uv sync để cài dependencies
# Cờ --no-install-project giúp bỏ qua việc build chính dự án thành package
RUN uv sync --no-install-project

# Expose port
EXPOSE 8000

# Tự động chạy seed data trước khi khởi chạy FastAPI server
CMD ["sh", "-c", "uv run python seed.py && uv run uvicorn app.main:app --host 0.0.0.0 --port 8000"]
