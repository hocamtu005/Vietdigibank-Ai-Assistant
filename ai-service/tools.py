import asyncio
import hashlib
import math
import os
import re
from typing import Any, Dict, List, Optional
import httpx

# URL gốc của Backend FastAPI trong mạng Docker Compose (mặc định http://backend:8000/api/v1)
BACKEND_API_URL = os.getenv("BACKEND_API_URL", "http://backend:8000/api/v1").rstrip("/")
BACKEND_SERVICE_KEY = os.getenv(
    "BACKEND_SERVICE_KEY", "vietdigibank-super-secret-key-change-in-production-2026"
)
DATABASE_URL = os.getenv("DATABASE_URL", "")
DEFAULT_TIMEOUT = 10.0

EMBEDDING_DIM = 384
_MODEL_INSTANCE = None
_MODEL_LOAD_FAILED = False


def _tokenize_vietnamese(text: str) -> List[str]:
    """Tách từ đơn và cụm 2 từ (bigram) phục vụ fallback embedding xác định."""
    cleaned = re.sub(r"[^\w\s]", " ", text.lower(), flags=re.UNICODE)
    words = [w for w in cleaned.split() if w]
    tokens = list(words)
    for i in range(len(words) - 1):
        tokens.append(f"{words[i]}_{words[i + 1]}")
    return tokens


def compute_fallback_embedding(text: str, dim: int = EMBEDDING_DIM) -> List[float]:
    """Tạo vector 384 chiều chuẩn hóa L2 khớp hoàn toàn với Backend embeddings.py."""
    vec = [0.0] * dim
    tokens = _tokenize_vietnamese(text)
    if not tokens:
        return vec

    for tok in tokens:
        digest = hashlib.sha256(tok.encode("utf-8")).digest()
        idx = int.from_bytes(digest[:4], "little") % dim
        sign = 1.0 if (digest[4] & 1) == 0 else -1.0
        weight = 1.5 if "_" in tok else 1.0
        vec[idx] += sign * weight

    norm = math.sqrt(sum(v * v for v in vec))
    if norm > 0:
        vec = [round(v / norm, 6) for v in vec]
    return vec


def generate_embedding(text: str) -> List[float]:
    """Sinh vector embedding 384 chiều từ câu truy vấn bằng all-MiniLM-L6-v2 (có fallback)."""
    global _MODEL_INSTANCE, _MODEL_LOAD_FAILED

    if not text or not text.strip():
        return [0.0] * EMBEDDING_DIM

    if not _MODEL_LOAD_FAILED:
        try:
            if _MODEL_INSTANCE is None:
                from sentence_transformers import SentenceTransformer

                _MODEL_INSTANCE = SentenceTransformer("all-MiniLM-L6-v2")
            vector = _MODEL_INSTANCE.encode(text, normalize_embeddings=True)
            return [float(x) for x in vector.tolist()]
        except Exception:
            _MODEL_LOAD_FAILED = True

    return compute_fallback_embedding(text)


def _build_headers(token: Optional[str] = None) -> Dict[str, str]:
    """Tạo HTTP headers kèm JWT Bearer token nếu có."""
    headers = {"Content-Type": "application/json"}
    if token:
        clean_token = token.removeprefix("Bearer ").strip()
        if clean_token:
            headers["Authorization"] = f"Bearer {clean_token}"
    return headers


async def get_balance(token: str) -> Dict[str, Any]:
    """Gọi API lấy số dư tài khoản từ Backend: GET /api/v1/tools/balance."""
    url = f"{BACKEND_API_URL}/tools/balance"
    async with httpx.AsyncClient(timeout=DEFAULT_TIMEOUT) as client:
        response = await client.get(url, headers=_build_headers(token))
        response.raise_for_status()
        return response.json()


async def get_transactions(
    token: str,
    limit: int = 20,
    offset: int = 0,
) -> List[Dict[str, Any]]:
    """Gọi API lấy lịch sử giao dịch từ Backend: GET /api/v1/tools/transactions."""
    url = f"{BACKEND_API_URL}/tools/transactions"
    params = {"limit": limit, "offset": offset}
    async with httpx.AsyncClient(timeout=DEFAULT_TIMEOUT) as client:
        response = await client.get(url, headers=_build_headers(token), params=params)
        response.raise_for_status()
        return response.json()


async def get_loan_advice(
    token: str,
    data: Dict[str, Any],
    raise_error: bool = False,
) -> Dict[str, Any]:
    """Gọi API tư vấn khoản vay (tính DTI) từ Backend: POST /api/v1/tools/loan-advice."""
    url = f"{BACKEND_API_URL}/tools/loan-advice"
    params = {"raise_error": str(raise_error).lower()}
    async with httpx.AsyncClient(timeout=DEFAULT_TIMEOUT) as client:
        response = await client.post(
            url,
            headers=_build_headers(token),
            params=params,
            json=data,
        )
        # Nếu Backend trả về 400 (DTI > 50% khi raise_error=True), trích xuất detail để AI giải thích
        if response.status_code == 400:
            err_body = response.json()
            if isinstance(err_body, dict) and "detail" in err_body:
                return err_body["detail"]
        response.raise_for_status()
        return response.json()


async def save_audit_log(
    payload: Dict[str, Any],
    token: Optional[str] = None,
) -> Optional[Dict[str, Any]]:
    """Tự động gửi log hội thoại AI sang Backend lưu vào bảng chat_audit_logs."""
    url = f"{BACKEND_API_URL}/tools/audit-log"
    headers = _build_headers(token)
    headers["X-Service-Key"] = BACKEND_SERVICE_KEY
    async with httpx.AsyncClient(timeout=5.0) as client:
        response = await client.post(url, headers=headers, json=payload)
        if response.status_code in (200, 201):
            return response.json()
        return None


def _query_pgvector_sync(
    db_url: str,
    query_vec: List[float],
    top_k: int = 3,
) -> List[Dict[str, Any]]:
    """Truy vấn trực tiếp PostgreSQL pgvector (cosine distance <=>) cho tài liệu đã published."""
    import psycopg2

    sync_dsn = db_url.replace("postgresql+asyncpg://", "postgresql://")
    vec_literal = "[" + ",".join(str(float(x)) for x in query_vec) + "]"

    conn = psycopg2.connect(sync_dsn, connect_timeout=2)
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, title, content, version, status,
                       1.0 - (embedding <=> %s::vector) AS similarity
                FROM knowledge_documents
                WHERE status = 'published' AND embedding IS NOT NULL
                ORDER BY embedding <=> %s::vector ASC
                LIMIT %s
                """,
                (vec_literal, vec_literal, top_k),
            )
            rows = cur.fetchall()
            return [
                {
                    "id": row[0],
                    "title": row[1],
                    "content": row[2],
                    "version": row[3],
                    "status": row[4],
                    "similarity": round(float(row[5] or 0.0), 4),
                }
                for row in rows
            ]
    finally:
        conn.close()


async def get_product_info(
    query: str,
    token: Optional[str] = None,
    top_k: int = 3,
) -> List[Dict[str, Any]]:
    """Công cụ RAG: Sinh vector từ câu hỏi, tìm kiếm Top 3 tài liệu tri thức khớp nhất trong pgvector."""
    query_vec = generate_embedding(query)

    # 1. Ưu tiên truy vấn trực tiếp PostgreSQL pgvector nếu có DATABASE_URL
    if DATABASE_URL:
        try:
            pg_results = await asyncio.wait_for(
                asyncio.to_thread(_query_pgvector_sync, DATABASE_URL, query_vec, top_k),
                timeout=2.5,
            )
            if pg_results:
                return pg_results
        except Exception as pg_err:
            print(f"[ai-service] pgvector trực tiếp chưa khả dụng ({pg_err}), chuyển sang Backend KB API.")

    # 2. Fallback qua Backend API: POST /api/v1/tools/knowledge-base/search
    url = f"{BACKEND_API_URL}/tools/knowledge-base/search"
    headers = _build_headers(token)
    headers["X-Service-Key"] = BACKEND_SERVICE_KEY
    async with httpx.AsyncClient(timeout=DEFAULT_TIMEOUT) as client:
        response = await client.post(
            url,
            headers=headers,
            json={"query": query, "embedding": query_vec, "top_k": top_k},
        )
        response.raise_for_status()
        return response.json()

