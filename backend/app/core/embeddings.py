import hashlib
import math
import re
from typing import List

EMBEDDING_DIM = 384
_MODEL_INSTANCE = None
_MODEL_LOAD_FAILED = False


def _tokenize_vietnamese(text: str) -> List[str]:
    """Tách từ đơn và cụm 2 từ (bigram) phục vụ fallback embedding không phụ thuộc mạng."""
    cleaned = re.sub(r"[^\w\s]", " ", text.lower(), flags=re.UNICODE)
    words = [w for w in cleaned.split() if w]
    tokens = list(words)
    for i in range(len(words) - 1):
        tokens.append(f"{words[i]}_{words[i + 1]}")
    return tokens


def compute_fallback_embedding(text: str, dim: int = EMBEDDING_DIM) -> List[float]:
    """Tạo vector 384 chiều chuẩn hóa L2 theo phương pháp feature hashing xác định."""
    vec = [0.0] * dim
    tokens = _tokenize_vietnamese(text)
    if not tokens:
        return vec

    for tok in tokens:
        digest = hashlib.sha256(tok.encode("utf-8")).digest()
        idx = int.from_bytes(digest[:4], "little") % dim
        sign = 1.0 if (digest[4] & 1) == 0 else -1.0
        # Trọng số cao hơn cho bigram (cụm từ khóa ghép như lãi_suất, hạn_mức)
        weight = 1.5 if "_" in tok else 1.0
        vec[idx] += sign * weight

    norm = math.sqrt(sum(v * v for v in vec))
    if norm > 0:
        vec = [round(v / norm, 6) for v in vec]
    return vec


def generate_embedding(text: str) -> List[float]:
    """Tạo vector embedding 384 chiều bằng sentence-transformers (all-MiniLM-L6-v2).

    Nếu môi trường chưa cài thư viện hoặc không có kết nối tải model,
    tự động sử dụng hàm fallback hashing xác định.
    """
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

    return compute_fallback_embedding(text, dim=EMBEDDING_DIM)


def cosine_similarity(vec_a: List[float], vec_b: List[float]) -> float:
    """Tính độ tương đồng cosine giữa 2 vector."""
    if not vec_a or not vec_b or len(vec_a) != len(vec_b):
        return 0.0
    dot = sum(a * b for a, b in zip(vec_a, vec_b))
    norm_a = math.sqrt(sum(a * a for a in vec_a))
    norm_b = math.sqrt(sum(b * b for b in vec_b))
    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0
    return dot / (norm_a * norm_b)
