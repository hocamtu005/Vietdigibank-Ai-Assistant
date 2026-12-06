import json
import re
from datetime import datetime
from typing import Annotated, Any, Dict, List, Optional, Tuple
from fastapi import FastAPI, Header, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from forecast import generate_cashflow_forecast
from guardrails import (
    build_out_of_scope_reply,
    check_output_safety,
    detect_out_of_scope,
    mask_pii,
)
from llm_adapter import generate_response, get_active_model_name
import tools as backend_tools

PROMPT_VERSION = "system-prompt-customer-v3.2"

INTENT_LABELS = {
    "balance": "Tra cứu số dư",
    "transactions": "Phân tích chi tiêu & Giao dịch",
    "loan_advice": "Tư vấn vay vốn",
    "product_info": "Tra cứu sản phẩm, lãi suất & điều khoản (RAG)",
    "out_of_scope": "Ngoài phạm vi hỗ trợ",
    "general": "Hỏi đáp chung",
}

app = FastAPI(
    title="VietDigiBank AI Service",
    description="Dịch vụ xử lý hội thoại AI tích hợp Guardrails, Tool Calling và Audit Logging.",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    """Dữ liệu đầu vào cho API Chat AI."""

    message: str = Field(..., min_length=1, description="Câu hỏi hoặc yêu cầu từ người dùng")
    user_id: Optional[str] = Field(None, description="Mã định danh người dùng")
    token: Optional[str] = Field(None, description="JWT Token (tùy chọn nếu truyền qua Header)")
    context: Optional[Dict[str, Any]] = Field(default=None, description="Ngữ cảnh bổ sung")


class ChatResponse(BaseModel):
    """Phản hồi từ AI Service."""

    reply: str = Field(..., description="Câu trả lời do Trợ lý AI tạo ra")
    tool_calls: List[Dict[str, Any]] = Field(
        default_factory=list, description="Danh sách tool backend đã được gọi"
    )
    guardrails_triggered: List[str] = Field(
        default_factory=list, description="Các quy tắc bảo vệ đã kích hoạt (nếu có)"
    )
    model: str = Field(..., description="Tên mô hình LLM được sử dụng")


def _extract_loan_params(message: str) -> Dict[str, Any]:
    """Trích xuất mục đích, số tiền và kỳ hạn vay từ câu hỏi tự nhiên."""
    lower_msg = message.lower()

    purpose = "Tiêu dùng cá nhân"
    if any(k in lower_msg for k in ["mua xe", "ô tô", "xe hơi", "oto"]):
        purpose = "Mua ô tô"
    elif any(k in lower_msg for k in ["mua nhà", "bất động sản", "chung cư", "sửa nhà"]):
        purpose = "Mua nhà / Bất động sản"
    elif any(k in lower_msg for k in ["kinh doanh", "khởi nghiệp", "mở cửa hàng"]):
        purpose = "Kinh doanh"

    amount = 200_000_000.0
    ty_match = re.search(r"(\d+(?:[.,]\d+)?)\s*(?:tỷ|ty)", lower_msg)
    trieu_match = re.search(r"(\d+(?:[.,]\d+)?)\s*(?:triệu|trieu|tr)", lower_msg)
    if ty_match:
        val = float(ty_match.group(1).replace(",", "."))
        amount = val * 1_000_000_000
    elif trieu_match:
        val = float(trieu_match.group(1).replace(",", "."))
        amount = val * 1_000_000

    term_months = 36
    month_match = re.search(r"(\d+)\s*(?:tháng|thang)", lower_msg)
    year_match = re.search(r"(\d+)\s*(?:năm|nam)", lower_msg)
    if month_match:
        term_months = max(1, min(360, int(month_match.group(1))))
    elif year_match:
        term_months = max(1, min(360, int(year_match.group(1)) * 12))

    return {
        "purpose": purpose,
        "amount": amount,
        "term_months": term_months,
    }


def _detect_intent(message: str) -> str:
    """Phân loại ý định câu hỏi để quyết định gọi Tool Backend hoặc RAG Knowledge Base."""
    lower = message.lower()
    if any(k in lower for k in ["số dư", "so du", "balance", "còn bao nhiêu tiền", "tài khoản của tôi"]):
        return "balance"
    if any(k in lower for k in ["giao dịch", "chi tiêu", "mua sắm", "lịch sử", "transaction", "spending"]):
        return "transactions"

    # Nếu khách hỏi tính khoản vay kèm số tiền hoặc tư vấn DTI -> gọi loan_advice
    has_loan_word = any(k in lower for k in ["vay", "tín dụng", "trả góp", "dti", "loan"])
    has_loan_amount = bool(re.search(r"\d+(?:[.,]\d+)?\s*(?:tỷ|ty|triệu|trieu|tr)\b", lower))
    if has_loan_word and (has_loan_amount or any(k in lower for k in ["tư vấn", "tính", "đủ điều kiện", "dti"])):
        return "loan_advice"

    # Câu hỏi chính sách, lãi suất, điều khoản, biểu phí, hạn mức, FAQ -> gọi RAG get_product_info
    if any(
        k in lower
        for k in [
            "lãi suất",
            "lai suat",
            "điều khoản",
            "dieu khoan",
            "phí",
            "biểu phí",
            "hạn mức",
            "han muc",
            "quy định",
            "chính sách",
            "sản phẩm",
            "tiết kiệm",
            "chứng chỉ tiền gửi",
            "khóa thẻ",
            "sinh trắc học",
            "faq",
        ]
    ):
        return "product_info"

    if has_loan_word:
        return "loan_advice"
    return "general"


def _format_fallback_reply(
    intent: str,
    tool_name: Optional[str],
    tool_result: Any,
    user_message: str,
) -> str:
    """Định dạng câu trả lời tự nhiên bằng tiếng Việt khi LLM đang chạy ở chế độ mock/không có API key."""
    if tool_name == "get_balance" and isinstance(tool_result, dict):
        balance = float(tool_result.get("balance", 0))
        acc_num = tool_result.get("account_number", "1049283741")
        currency = tool_result.get("currency", "VND")
        return (
            f"Số dư khả dụng hiện tại trên tài khoản thanh toán **{acc_num}** của bạn là "
            f"**{balance:,.0f} {currency}**."
        )

    if tool_name == "get_transactions" and isinstance(tool_result, list):
        debit_txs = [t for t in tool_result if t.get("type") == "DEBIT"]
        total_spent = sum(float(t.get("amount", 0)) for t in debit_txs)
        top_items = debit_txs[:3]
        lines = [
            f"Tôi đã tổng hợp **{len(tool_result)} giao dịch** gần nhất của bạn (tổng chi tiêu: **{total_spent:,.0f} VND**):"
        ]
        for tx in top_items:
            merchant = tx.get("merchant") or tx.get("description") or "Giao dịch"
            amt = float(tx.get("amount", 0))
            cat = tx.get("category") or "Khác"
            lines.append(f"• **{merchant}** ({cat}): **{amt:,.0f} VND**")
        return "\n".join(lines)

    if tool_name == "get_loan_advice" and isinstance(tool_result, dict):
        req_amt = float(tool_result.get("requested_amount", 0))
        term = tool_result.get("term_months", 36)
        dti = tool_result.get("dti", 0)
        monthly = float(tool_result.get("monthly_payment", 0))
        rate = tool_result.get("interest_rate", 8.5)
        eligible = tool_result.get("eligible", False)
        disclaimer = tool_result.get(
            "disclaimer",
            "Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.",
        )
        if eligible:
            return (
                f"Với khoản vay **{req_amt:,.0f} VND** trong **{term} tháng** (lãi suất tham khảo **{rate}%/năm**), "
                f"khoản trả hàng tháng ước tính là **{monthly:,.0f} VND** và tỷ lệ DTI của bạn đạt **{dti}%** (trong ngưỡng an toàn ≤ 50%).\n"
                f"*{disclaimer}*"
            )
        suggestions = tool_result.get("suggestions") or []
        sug_text = f" Gợi ý: {suggestions[0]}" if suggestions else ""
        return (
            f"Với khoản vay **{req_amt:,.0f} VND** trong **{term} tháng**, tỷ lệ DTI ước tính là **{dti}%**, vượt ngưỡng an toàn 50%.{sug_text}\n"
            f"*{disclaimer}*"
        )

    if tool_name == "get_product_info" and isinstance(tool_result, list):
        if not tool_result:
            return (
                "Hiện tôi chưa tìm thấy tài liệu chính sách phù hợp trong Kho tri thức VietDigiBank. "
                "Bạn vui lòng mô tả chi tiết hơn hoặc bấm Chuyển sang nhân viên để được hỗ trợ."
            )
        top_doc = tool_result[0]
        lines = [
            f"Theo tài liệu **{top_doc.get('title')}** ({top_doc.get('version', 'v1.0')}):",
            f"{top_doc.get('content')}",
        ]
        if len(tool_result) > 1:
            related = ", ".join(
                f"{d.get('title')} ({d.get('version', 'v1.0')})" for d in tool_result[1:3]
            )
            lines.append(f"\n*Tài liệu tham khảo liên quan:* {related}.")
        return "\n".join(lines)

    if intent != "general":
        return (
            f"Tôi đã tiếp nhận câu hỏi **\"{user_message}\"** nhưng chưa thể truy xuất dữ liệu cá nhân do thiếu phiên xác thực (JWT Token) hoặc kết nối Backend. "
            "Vui lòng đăng nhập lại bằng tài khoản thật để AI tra cứu chính xác dữ liệu của bạn."
        )

    return (
        f"Xin chào! Tôi là Trợ lý AI VietDigiBank. Tôi đã nhận được câu hỏi của bạn: **\"{user_message}\"**. "
        "Bạn có thể hỏi tôi về **số dư tài khoản**, **lịch sử giao dịch / chi tiêu** hoặc **tư vấn khoản vay** bất cứ lúc nào!"
    )


async def _run_intent_tool(
    intent: str,
    user_message: str,
    jwt_token: Optional[str],
) -> Tuple[Optional[str], Any]:
    """Gọi Tool Backend hoặc công cụ RAG tương ứng với Intent đã phân tích."""
    if intent == "balance" and jwt_token:
        res = await backend_tools.get_balance(jwt_token)
        return "get_balance", res
    if intent == "transactions" and jwt_token:
        res = await backend_tools.get_transactions(jwt_token, limit=15)
        return "get_transactions", res
    if intent == "loan_advice" and jwt_token:
        loan_data = _extract_loan_params(user_message)
        res = await backend_tools.get_loan_advice(jwt_token, loan_data)
        return "get_loan_advice", res
    if intent == "product_info":
        res = await backend_tools.get_product_info(user_message, token=jwt_token, top_k=3)
        return "get_product_info", res
    return None, None


async def _record_audit_log(
    jwt_token: Optional[str],
    user_message: str,
    ai_response: str,
    intent: str,
    tool_calls_log: List[Dict[str, Any]],
    tool_result: Any,
    guardrails_triggered: List[str],
    model_version: str,
) -> None:
    """Gửi log hội thoại về Backend để lưu vào bảng chat_audit_logs (non-blocking)."""
    try:
        tool_call_summary = (
            ", ".join(tc.get("tool", "") for tc in tool_calls_log if tc.get("tool"))
            if tool_calls_log
            else None
        )
        tool_data_str = (
            json.dumps(tool_result, ensure_ascii=False)
            if tool_result is not None
            else None
        )
        status_val = "needs_review" if (guardrails_triggered or intent == "loan_advice") else "reviewed"
        audit_payload = {
            "user_message": user_message,
            "ai_response": ai_response,
            "intent": intent,
            "intent_label": INTENT_LABELS.get(intent, intent),
            "tool_calls": tool_call_summary,
            "tool_data": tool_data_str,
            "guardrails_triggered": guardrails_triggered,
            "model_version": model_version,
            "prompt_version": PROMPT_VERSION,
            "status": status_val,
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M"),
        }
        await backend_tools.save_audit_log(audit_payload, token=jwt_token)
    except Exception as audit_err:
        print(f"[ai-service] Không thể ghi audit log: {audit_err}")


@app.get("/", tags=["Health"])
async def root():
    return {"service": "VietDigiBank AI Service", "status": "running"}


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "healthy", "model": get_active_model_name()}


@app.post("/ai/chat", response_model=ChatResponse, tags=["AI Chat"])
async def chat_with_ai(
    payload: ChatRequest,
    authorization: Annotated[Optional[str], Header()] = None,
):
    """Endpoint tiếp nhận câu hỏi từ Frontend, áp dụng Guardrails, gọi Tool Backend, sinh câu trả lời LLM và ghi Audit Log."""
    user_message = payload.message.strip()
    if not user_message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Nội dung câu hỏi không được để trống.",
        )

    # Trích xuất JWT token nếu có (ưu tiên Header Authorization, sau đó payload.token)
    jwt_token: Optional[str] = None
    if authorization and authorization.lower().startswith("bearer "):
        jwt_token = authorization.split(" ", 1)[1].strip()
    elif payload.token:
        jwt_token = payload.token.strip()

    guardrails_triggered: List[str] = []
    active_model = get_active_model_name()

    # ==========================================================================
    # BƯỚC 1: Mask PII (Che SĐT, Số tài khoản, CCCD trước khi gửi sang LLM)
    # ==========================================================================
    masked_message = mask_pii(user_message)
    if masked_message != user_message:
        guardrails_triggered.append("pii_masked")

    # ==========================================================================
    # BƯỚC 2: Detect Out-of-Scope (Chuyển tiền, Chứng khoán, Ngoại tệ)
    # ==========================================================================
    out_of_scope_category = detect_out_of_scope(masked_message)
    if out_of_scope_category:
        guardrails_triggered.append("out_of_scope_blocked")
        refusal_reply = build_out_of_scope_reply(out_of_scope_category)
        await _record_audit_log(
            jwt_token=jwt_token,
            user_message=masked_message,
            ai_response=refusal_reply,
            intent="out_of_scope",
            tool_calls_log=[],
            tool_result=None,
            guardrails_triggered=guardrails_triggered,
            model_version=active_model,
        )
        return ChatResponse(
            reply=refusal_reply,
            tool_calls=[],
            guardrails_triggered=guardrails_triggered,
            model=active_model,
        )

    # ==========================================================================
    # BƯỚC 3: Nhận diện Intent và gọi Tool Backend
    # ==========================================================================
    intent = _detect_intent(masked_message)
    tool_calls_log: List[Dict[str, Any]] = []
    tool_name: Optional[str] = None
    tool_result: Any = None

    if intent == "product_info" or (intent != "general" and jwt_token):
        try:
            tool_name, tool_result = await _run_intent_tool(
                intent, masked_message, jwt_token
            )
            if tool_name:
                tool_calls_log.append({"tool": tool_name, "result": tool_result})
                if tool_name == "get_loan_advice":
                    guardrails_triggered.append("loan_disclaimer_enforced")
                elif tool_name == "get_product_info":
                    guardrails_triggered.append("rag_grounded")
        except Exception as tool_err:
            tool_calls_log.append({"tool": f"{intent}_error", "error": str(tool_err)})

    # ==========================================================================
    # BƯỚC 4: Xây dựng Prompt (đã che PII) và gọi LLM sinh câu trả lời
    # ==========================================================================
    if tool_name == "get_product_info" and isinstance(tool_result, list):
        prompt = (
            f"Câu hỏi của khách hàng: \"{masked_message}\"\n"
            "Công cụ RAG (pgvector) đã truy xuất các đoạn tài liệu tri thức VietDigiBank liên quan nhất:\n"
            f"{json.dumps(tool_result, ensure_ascii=False, indent=2)}\n\n"
            "Yêu cầu: Hãy tổng hợp câu trả lời tiếng Việt tự nhiên, súc tích và CHỈ dựa vào các tài liệu "
            "được truy xuất ở trên (nêu đúng con số lãi suất, phí, hạn mức trong tài liệu và trích dẫn tên tài liệu). "
            "Không tự suy diễn con số ngoài tài liệu và không cam kết lợi nhuận."
        )
    elif tool_name and tool_result is not None:
        prompt = (
            f"Câu hỏi của khách hàng: \"{masked_message}\"\n"
            f"Công cụ hệ thống đã gọi: {tool_name}\n"
            f"Dữ liệu thực tế trả về từ VietDigiBank Backend:\n"
            f"{json.dumps(tool_result, ensure_ascii=False, indent=2)}\n\n"
            "Yêu cầu: Hãy diễn đạt kết quả trên thành câu trả lời tiếng Việt tự nhiên, thân thiện, "
            "chính xác tuyệt đối theo số liệu hệ thống. Không cam kết lợi nhuận hoặc bảo đảm phê duyệt. "
            "Nếu là tư vấn vay, bắt buộc giữ nguyên câu disclaimer."
        )
    elif intent != "general" and not jwt_token:
        prompt = (
            f"Khách hàng hỏi: \"{masked_message}\"\n"
            "Lưu ý: Hiện không có JWT Token hợp lệ để truy vấn dữ liệu cá nhân từ Backend. "
            "Hãy trả lời lịch sự bằng tiếng Việt, hướng dẫn khách hàng đăng nhập lại để tra cứu."
        )
    else:
        prompt = (
            f"Khách hàng ngân hàng số VietDigiBank hỏi: \"{masked_message}\"\n"
            "Hãy trả lời tự nhiên, hữu ích, lịch sự bằng tiếng Việt. Không cam kết lợi nhuận."
        )

    if active_model == "mock-llm-v1":
        reply_text = _format_fallback_reply(intent, tool_name, tool_result, masked_message)
    else:
        try:
            reply_text = await generate_response(prompt)
        except Exception as llm_err:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=f"Lỗi khi kết nối tới mô hình LLM: {llm_err}",
            )

    # ==========================================================================
    # BƯỚC 5: Kiểm tra an toàn đầu ra (check_output_safety)
    # ==========================================================================
    safety_result = check_output_safety(reply_text, tool_result)
    if not safety_result["is_safe"]:
        guardrails_triggered.extend(safety_result["flags"])
        reply_text = safety_result["safe_response"]

    # ==========================================================================
    # BƯỚC 6: Tự động ghi Audit Log về Backend PostgreSQL
    # ==========================================================================
    await _record_audit_log(
        jwt_token=jwt_token,
        user_message=masked_message,
        ai_response=reply_text,
        intent=intent,
        tool_calls_log=tool_calls_log,
        tool_result=tool_result,
        guardrails_triggered=guardrails_triggered,
        model_version=active_model,
    )

    return ChatResponse(
        reply=reply_text,
        tool_calls=tool_calls_log,
        guardrails_triggered=guardrails_triggered,
        model=active_model,
    )


@app.get("/ai/forecast", tags=["Cashflow Forecast"])
async def get_cashflow_forecast(
    user_id: str = Query(default="customer", description="Username hoặc ID người dùng"),
    confidence: int = Query(default=90, ge=80, le=99, description="Độ tin cậy (%)"),
    authorization: Annotated[Optional[str], Header()] = None,
):
    """Dự đoán dòng tiền 30 ngày tới bằng Prophet kèm khoảng tin cậy (confidence interval)."""
    jwt_token: Optional[str] = None
    if authorization and authorization.lower().startswith("bearer "):
        jwt_token = authorization.split(" ", 1)[1].strip()

    return await generate_cashflow_forecast(
        user_id=user_id.strip() or "customer",
        confidence_level=confidence / 100.0,
        token=jwt_token,
    )
