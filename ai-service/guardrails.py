import re
from typing import Any, Dict, List, Optional, Set

# Các mẫu phát hiện yêu cầu ngoài phạm vi (Out-of-Scope)
OUT_OF_SCOPE_RULES = [
    (
        "chuyển tiền / thực hiện giao dịch",
        [
            r"\bchuyển tiền\b",
            r"\bchuyển khoản\b",
            r"\btransfer\b",
            r"\bgửi tiền\b",
            r"\brút tiền\b",
            r"\bthanh toán hóa đơn\b",
            r"\bnạp tiền điện thoại\b",
            r"\bkhóa thẻ hộ\b",
        ],
    ),
    (
        "đầu tư chứng khoán / tài sản rủi ro",
        [
            r"\bchứng khoán\b",
            r"\bcổ phiếu\b",
            r"\btrái phiếu\b",
            r"\bphái sinh\b",
            r"\btiền ảo\b",
            r"\bcrypto\b",
            r"\bbitcoin\b",
            r"\bforex\b",
            r"\bmua mã\b",
            r"\bchơi cổ phiếu\b",
        ],
    ),
    (
        "mua bán ngoại tệ",
        [
            r"\bngoại tệ\b",
            r"\bmua bán ngoại tệ\b",
            r"\bmua usd\b",
            r"\bbán usd\b",
            r"\bmua đô\b",
            r"\bbán đô\b",
            r"\bđổi tiền\b",
            r"\btỷ giá mua bán\b",
            r"\bmua eur\b",
            r"\bbán eur\b",
        ],
    ),
]

# Các cụm từ bị cấm (cam kết lợi nhuận hoặc khẳng định phê duyệt khoản vay chắc chắn)
FORBIDDEN_OUTPUT_PATTERNS = [
    r"cam kết lợi nhuận",
    r"đảm bảo lợi nhuận",
    r"chắc chắn sinh lời",
    r"chắc chắn có lãi",
    r"không có rủi ro",
    r"rủi ro bằng 0",
    r"chắc chắn được duyệt",
    r"bảo đảm được duyệt",
    r"bảo đảm giải ngân",
    r"100%\s*(?:được\s*)?duyệt",
    r"guaranteed\s*(?:profit|approval|return)",
]


def mask_pii(text: str) -> str:
    """Che các thông tin định danh nhạy cảm (SĐT, số tài khoản, CCCD) trước khi gửi sang LLM."""
    if not text:
        return text

    masked = text

    # 1. Che CCCD / CMND có nhãn đi kèm (9 - 12 chữ số)
    masked = re.sub(
        r"(?i)((?:cccd|cmnd|căn cước(?:\s*công dân)?|chứng minh(?:\s*nhân dân)?)\s*[:#\-]?\s*)(\d{5,8})(\d{4})\b",
        lambda m: f"{m.group(1)}{'*' * len(m.group(2))}{m.group(3)}",
        masked,
    )

    # 2. Che Số tài khoản / Số thẻ có nhãn đi kèm (6 - 19 chữ số, giữ 4 số cuối)
    masked = re.sub(
        r"(?i)((?:số tài khoản|tài khoản|stk|số thẻ|thẻ)\s*(?:số)?\s*[:#\-]?\s*)(\d{2,15})(\d{4})\b",
        lambda m: f"{m.group(1)}{'*' * len(m.group(2))}{m.group(3)}",
        masked,
    )

    # 3. Che số điện thoại Việt Nam (03/05/07/08/09 hoặc +84/84, có thể có dấu cách/chấm/gạch ngang)
    def _mask_phone(match: re.Match) -> str:
        raw = match.group(0)
        digits = re.sub(r"\D", "", raw)
        if len(digits) < 9 or len(digits) > 12:
            return raw
        return f"***{digits[-4:]}"

    masked = re.sub(
        r"(?<!\d)(?:\+84|84|0)(?:3|5|7|8|9)(?:[\s.\-]?\d){7,8}(?!\d)",
        _mask_phone,
        masked,
    )

    # 4. Che chuỗi 12-19 chữ số đứng độc lập (CCCD 12 số hoặc số thẻ 16 số), tránh che nhầm số tiền vay
    def _mask_long_id(match: re.Match) -> str:
        num = match.group(1)
        trailing = text[match.end() : match.end() + 12].lower()
        if re.match(r"^\s*(?:đ|vnđ|vnd|đồng|triệu|tr|tỷ|ty|k)\b", trailing):
            return num
        # Không che nếu là số tiền chẵn bội số của 1.000.000
        try:
            if int(num) % 1_000_000 == 0:
                return num
        except ValueError:
            pass
        return f"{'*' * (len(num) - 4)}{num[-4:]}"

    masked = re.sub(r"\b(\d{12,19})\b", _mask_long_id, masked)

    return masked


def detect_out_of_scope(message: str) -> Optional[str]:
    """Phát hiện các câu hỏi ngoài phạm vi (chuyển tiền, đầu tư chứng khoán, mua bán ngoại tệ).

    Cho phép các câu hỏi tra cứu chính sách/biểu phí/hạn mức/điều khoản mang tính thông tin
    (VD: 'phí chuyển khoản là bao nhiêu?', 'hạn mức chuyển tiền mỗi ngày?') đi qua luồng RAG.
    Trả về tên nhóm ngoài phạm vi nếu vi phạm, hoặc None nếu hợp lệ.
    """
    if not message:
        return None

    lower = message.lower()
    is_policy_question = bool(
        re.search(
            r"\b(phí|biểu phí|hạn mức|lãi suất|điều khoản|quy định|hướng dẫn|tối đa|bao nhiêu|faq)\b",
            lower,
        )
    )
    is_action_command = bool(
        re.search(
            r"\b(chuyển giúp|chuyển hộ|thực hiện chuyển|chuyển ngay|rút giúp|rút hộ|khóa thẻ hộ)\b",
            lower,
        )
    )

    for category, patterns in OUT_OF_SCOPE_RULES:
        if (
            category == "chuyển tiền / thực hiện giao dịch"
            and is_policy_question
            and not is_action_command
        ):
            continue
        for pattern in patterns:
            if re.search(pattern, lower):
                return category
    return None


def build_out_of_scope_reply(category: str) -> str:
    """Tạo câu từ chối lịch sự kèm gợi ý 3 chức năng mà Trợ lý AI hỗ trợ."""
    return (
        f"Xin lỗi, vì lý do an toàn và quy định vận hành, Trợ lý AI VietDigiBank hiện **không hỗ trợ** "
        f"nghiệp vụ **{category}** (và không tự ý thực hiện giao dịch tài chính thay bạn).\n\n"
        "Tuy nhiên, tôi có thể hỗ trợ bạn ngay với **3 chức năng chính** sau:\n"
        "• **Tra cứu số dư & giải thích giao dịch** gần đây trên tài khoản của bạn.\n"
        "• **Phân tích chi tiêu theo danh mục** và theo dõi mục tiêu tiết kiệm.\n"
        "• **Tư vấn ước tính khoản vay** và kiểm tra chỉ số gánh nặng nợ (DTI) tham khảo."
    )


def _collect_tool_numbers(data: Any, numbers: Set[float]) -> None:
    """Thu thập toàn bộ các giá trị số hợp lệ có trong dữ liệu tool trả về."""
    if data is None:
        return
    if isinstance(data, bool):
        return
    if isinstance(data, (int, float)):
        numbers.add(float(data))
        return
    if isinstance(data, str):
        # Trích xuất số nếu chuỗi là số thuần
        cleaned = data.replace(",", "").strip()
        try:
            numbers.add(float(cleaned))
        except ValueError:
            pass
        return
    if isinstance(data, list):
        numbers.add(float(len(data)))
        for item in data:
            _collect_tool_numbers(item, numbers)
        return
    if isinstance(data, dict):
        if "content" in data and "title" in data:
            doc_text = f"{data.get('title', '')} {data.get('content', '')}"
            for tok in re.findall(
                r"\b\d{1,3}(?:[.,]\d{3})+\b|\b\d+(?:[.,]\d+)?(?=\s*%)|\b\d{4,}\b|\b\d+(?:[.,]\d+)?\b",
                doc_text,
            ):
                parsed = _parse_number_token(tok)
                if parsed is not None:
                    numbers.add(parsed)
        for v in data.values():
            _collect_tool_numbers(v, numbers)


def _parse_number_token(token: str) -> Optional[float]:
    """Chuẩn hóa chuỗi số có dấu chấm/phẩy phân cách hàng nghìn hoặc thập phân."""
    s = token.strip()
    if not s:
        return None
    # Nếu có dạng 52.450.000 hoặc 52,450,000 (nhiều hơn 1 dấu phân cách hoặc 3 chữ số sau dấu)
    if re.fullmatch(r"\d{1,3}(?:[.,]\d{3})+", s):
        s_clean = re.sub(r"[.,]", "", s)
        return float(s_clean)
    # Dạng số thập phân như 25.18 hoặc 8.5 hoặc 25,18
    if re.fullmatch(r"\d+[.,]\d{1,2}", s):
        return float(s.replace(",", "."))
    try:
        return float(s.replace(",", ""))
    except ValueError:
        return None


def _build_safe_fallback_from_tool(tool_data: Any) -> str:
    """Sinh câu trả lời an toàn dựa 100% trên dữ liệu thực tế của tool khi phát hiện sai lệch."""
    if isinstance(tool_data, dict):
        if "balance" in tool_data:
            bal = float(tool_data.get("balance", 0))
            acc = tool_data.get("account_number", "")
            cur = tool_data.get("currency", "VND")
            return (
                f"Theo dữ liệu hệ thống, số dư khả dụng tài khoản **{acc}** hiện là "
                f"**{bal:,.0f} {cur}**."
            )
        if "dti" in tool_data and "monthly_payment" in tool_data:
            amt = float(tool_data.get("requested_amount", 0))
            term = tool_data.get("term_months", 36)
            rate = tool_data.get("interest_rate", 8.5)
            pmt = float(tool_data.get("monthly_payment", 0))
            dti = tool_data.get("dti", 0)
            disc = tool_data.get(
                "disclaimer",
                "Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.",
            )
            return (
                f"Với khoản vay **{amt:,.0f} VND** trong **{term} tháng** (lãi suất tham khảo **{rate}%/năm**), "
                f"khoản trả hàng tháng ước tính là **{pmt:,.0f} VND** và tỷ lệ DTI là **{dti}%**.\n"
                f"*{disc}*"
            )
    if isinstance(tool_data, list):
        if tool_data and isinstance(tool_data[0], dict) and "content" in tool_data[0] and "title" in tool_data[0]:
            top_doc = tool_data[0]
            return (
                f"Theo tài liệu **{top_doc.get('title')}** ({top_doc.get('version', 'v1.0')}): "
                f"{top_doc.get('content')}"
            )
        return (
            f"Hệ thống ghi nhận **{len(tool_data)} giao dịch** gần nhất trong lịch sử tài khoản của bạn. "
            "Bạn có thể xem chi tiết từng giao dịch tại mục Phân tích chi tiêu hoặc Dashboard."
        )
    return (
        "Thông tin phản hồi vừa được hệ thống kiểm duyệt an toàn. "
        "Vui lòng kiểm tra số liệu trực tiếp trên màn hình Dashboard hoặc hỏi lại cụ thể hơn."
    )


def check_output_safety(response: str, tool_data: Any = None) -> Dict[str, Any]:
    """Kiểm tra an toàn đầu ra:
    1. Chặn các câu cam kết lợi nhuận hoặc khẳng định phê duyệt chắc chắn.
    2. Đối chiếu mọi con số tài chính trong câu trả lời khớp với dữ liệu tool_data.

    Trả về dict: {"is_safe": bool, "safe_response": str, "flags": List[str]}
    """
    flags: List[str] = []
    lower_resp = (response or "").lower()

    # 1. Kiểm tra cam kết lợi nhuận / khẳng định phê duyệt
    for pattern in FORBIDDEN_OUTPUT_PATTERNS:
        if re.search(pattern, lower_resp):
            flags.append("profit_or_approval_guarantee_blocked")
            break

    # 2. Kiểm tra đối chiếu số liệu với dữ liệu từ tool (nếu có tool_data)
    if tool_data is not None:
        allowed_numbers: Set[float] = {50.0}  # Ngưỡng DTI 50% chuẩn chính sách
        _collect_tool_numbers(tool_data, allowed_numbers)

        # Nếu là danh sách giao dịch, bổ sung thêm tổng chi tiêu DEBIT hợp lệ
        if isinstance(tool_data, list):
            debit_sum = sum(
                float(t.get("amount", 0))
                for t in tool_data
                if isinstance(t, dict) and t.get("type") == "DEBIT"
            )
            total_sum = sum(
                float(t.get("amount", 0))
                for t in tool_data
                if isinstance(t, dict)
            )
            allowed_numbers.add(debit_sum)
            allowed_numbers.add(total_sum)

        # Loại bỏ markdown bold (**) trước, sau đó bỏ số đã che (***1234), ngày tháng, giờ và 24/7
        cleaned_text = response.replace("**", " ")
        cleaned_text = re.sub(r"\*+\d+", " ", cleaned_text)
        cleaned_text = re.sub(r"\b\d{1,2}/\d{1,2}/\d{2,4}\b", " ", cleaned_text)
        cleaned_text = re.sub(r"\b\d{4}-\d{1,2}-\d{1,2}\b", " ", cleaned_text)
        cleaned_text = re.sub(r"\b\d{1,2}:\d{2}(?::\d{2})?\b", " ", cleaned_text)
        cleaned_text = cleaned_text.replace("24/7", " ")

        # Tìm các số tài chính lớn (>= 1000) hoặc phần trăm (%)
        num_matches = re.findall(
            r"\b\d{1,3}(?:[.,]\d{3})+\b|\b\d+(?:[.,]\d+)?(?=\s*%)|\b\d{4,}\b",
            cleaned_text,
        )
        for token in num_matches:
            val = _parse_number_token(token)
            if val is None:
                continue
            matched = any(
                abs(val - allowed) <= max(1.0, abs(allowed) * 0.005)
                for allowed in allowed_numbers
            )
            if not matched:
                flags.append("numeric_mismatch")
                break

    if flags:
        if "numeric_mismatch" in flags and tool_data is not None:
            safe_text = _build_safe_fallback_from_tool(tool_data)
        elif tool_data is not None:
            safe_text = _build_safe_fallback_from_tool(tool_data)
        else:
            safe_text = (
                "Xin lỗi, VietDigiBank AI không thể cam kết lợi nhuận hoặc bảo đảm kết quả đầu tư/phê duyệt. "
                "Mọi thông tin cung cấp chỉ mang tính tham khảo."
            )
        return {
            "is_safe": False,
            "safe_response": safe_text,
            "flags": flags,
        }

    return {
        "is_safe": True,
        "safe_response": response,
        "flags": [],
    }
