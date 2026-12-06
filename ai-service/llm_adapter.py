import os
from typing import Optional
import httpx

LLM_PROVIDER = os.getenv("LLM_PROVIDER", "gemini").strip().lower()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY") or ""
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY") or ""
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

SYSTEM_INSTRUCTION = (
    "Bạn là Trợ lý AI Tài chính thông minh của ngân hàng số VietDigiBank. "
    "Hãy trả lời ngắn gọn, lịch sự, chính xác bằng tiếng Việt."
)


async def _call_gemini(prompt: str, api_key: str) -> str:
    """Gọi Gemini GenerateContent API."""
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{GEMINI_MODEL}:generateContent"
    )
    payload = {
        "system_instruction": {"parts": [{"text": SYSTEM_INSTRUCTION}]},
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
    }
    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(
            url,
            params={"key": api_key},
            json=payload,
        )
        resp.raise_for_status()
        data = resp.json()
        candidates = data.get("candidates", [])
        if candidates:
            parts = candidates[0].get("content", {}).get("parts", [])
            if parts and "text" in parts[0]:
                return parts[0]["text"]
    return "Xin lỗi, tôi chưa nhận được nội dung phản hồi từ mô hình Gemini."


async def _call_openai(prompt: str, api_key: str) -> str:
    """Gọi OpenAI Chat Completions API."""
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": OPENAI_MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_INSTRUCTION},
            {"role": "user", "content": prompt},
        ],
    }
    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(url, headers=headers, json=payload)
        resp.raise_for_status()
        data = resp.json()
        choices = data.get("choices", [])
        if choices:
            return choices[0].get("message", {}).get("content", "")
    return "Xin lỗi, tôi chưa nhận được nội dung phản hồi từ mô hình OpenAI."


def get_active_model_name() -> str:
    """Trả về tên mô hình đang được cấu hình."""
    if LLM_PROVIDER == "openai" and OPENAI_API_KEY:
        return OPENAI_MODEL
    if GEMINI_API_KEY:
        return GEMINI_MODEL
    if OPENAI_API_KEY:
        return OPENAI_MODEL
    return "mock-llm-v1"


async def generate_response(prompt: str) -> str:
    """Gửi prompt tới LLM (Gemini hoặc OpenAI) và nhận câu trả lời.

    Nếu chưa cấu hình API key trong môi trường, trả về phản hồi giả lập an toàn
    để khung dịch vụ hoạt động ổn định khi phát triển.
    """
    provider = LLM_PROVIDER
    gemini_key: Optional[str] = GEMINI_API_KEY or None
    openai_key: Optional[str] = OPENAI_API_KEY or None

    if provider == "openai" and openai_key:
        return await _call_openai(prompt, openai_key)

    if provider == "gemini" and gemini_key:
        return await _call_gemini(prompt, gemini_key)

    if gemini_key:
        return await _call_gemini(prompt, gemini_key)

    if openai_key:
        return await _call_openai(prompt, openai_key)

    return (
        f"[AI Service Mock] Xin chào! Tôi đã nhận được câu hỏi của bạn: \"{prompt}\". "
        "Dịch vụ AI (ai-service) đang chạy ở chế độ khung kết nối. "
        "Hãy cấu hình biến môi trường GEMINI_API_KEY hoặc OPENAI_API_KEY để kích hoạt LLM thực tế."
    )
