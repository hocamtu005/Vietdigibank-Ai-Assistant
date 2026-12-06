FROM python:3.11-slim

WORKDIR /app

# Cài đặt uv để quản lý cài đặt gói nhanh
RUN pip install --no-cache-dir uv

# Copy requirements và cài đặt dependencies
COPY requirements.txt .
RUN uv pip install --system --no-cache -r requirements.txt

# Copy toàn bộ mã nguồn AI Service
COPY . .

# Expose cổng 8001 cho AI Service
EXPOSE 8001

# Khởi chạy FastAPI server bằng uvicorn trên cổng 8001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]
