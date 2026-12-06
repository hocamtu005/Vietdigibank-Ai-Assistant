import asyncio
import math
import os
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional, Tuple

import tools as backend_tools

DATABASE_URL = os.getenv("DATABASE_URL", "")

# Chuỗi giao dịch lịch sử cơ sở dùng khi chạy chế độ offline/chưa kết nối DB hoặc user mới chưa có đủ lịch sử
BASELINE_DAILY_NET_SERIES: List[Tuple[int, float, str]] = [
    (-29, 28_000_000.0, "Lương tháng trước"),
    (-28, -450_000.0, "Ăn uống"),
    (-26, -1_250_000.0, "Mua sắm"),
    (-24, -320_000.0, "Di chuyển"),
    (-22, -2_100_000.0, "Hóa đơn & Tiện ích"),
    (-20, -680_000.0, "Ăn uống"),
    (-18, -1_400_000.0, "Giải trí cuối tuần"),
    (-16, -420_000.0, "Di chuyển"),
    (-14, 5_500_000.0, "Thu nhập phụ & hoàn tiền"),
    (-12, -890_000.0, "Ăn uống"),
    (-10, -1_950_000.0, "Mua sắm"),
    (-8, -510_000.0, "Y tế & Sức khỏe"),
    (-6, -1_200_000.0, "Giải trí cuối tuần"),
    (-4, -760_000.0, "Ăn uống"),
    (-2, -1_100_000.0, "Hóa đơn & Tiện ích"),
    (0, -350_000.0, "Chi tiêu gần nhất"),
]

CATEGORY_METADATA = {
    "Ăn uống & Nhà hàng": {"id": "fnb", "color": "#285C4D", "bgLight": "#EDF5EA"},
    "Mua sắm cá nhân": {"id": "shopping", "color": "#E07A5F", "bgLight": "#FDF2EF"},
    "Hóa đơn & Tiện ích": {"id": "bills", "color": "#457B9D", "bgLight": "#F0F6F9"},
    "Di chuyển & Xăng xe": {"id": "transport", "color": "#DDA15E", "bgLight": "#FDF7ED"},
    "Giải trí & Du lịch": {"id": "entertainment", "color": "#9C6ADE", "bgLight": "#F7F2FD"},
    "Y tế & Sức khỏe": {"id": "health", "color": "#2A9D8F", "bgLight": "#EDF8F6"},
}


def _fetch_user_history_from_pg_sync(user_id: str) -> Optional[Dict[str, Any]]:
    """Truy vấn số dư tài khoản thanh toán và lịch sử giao dịch từ PostgreSQL."""
    if not DATABASE_URL:
        return None
    import psycopg2

    sync_dsn = DATABASE_URL.replace("postgresql+asyncpg://", "postgresql://")
    conn = psycopg2.connect(sync_dsn, connect_timeout=2)
    try:
        with conn.cursor() as cur:
            if str(user_id).isdigit():
                cur.execute(
                    "SELECT id, username, full_name FROM users WHERE id = %s LIMIT 1",
                    (int(user_id),),
                )
            else:
                cur.execute(
                    "SELECT id, username, full_name FROM users WHERE username = %s LIMIT 1",
                    (str(user_id).strip(),),
                )
            user_row = cur.fetchone()
            if not user_row:
                return None

            uid, username, full_name = user_row
            cur.execute(
                """
                SELECT id, account_number, balance
                FROM accounts
                WHERE user_id = %s
                ORDER BY CASE WHEN type IN ('PAYMENT', 'CHECKING') THEN 0 ELSE 1 END, id ASC
                LIMIT 1
                """,
                (uid,),
            )
            acc_row = cur.fetchone()
            account_number = acc_row[1] if acc_row else "1049283741"
            current_balance = float(acc_row[2]) if acc_row else 52_450_000.0

            cur.execute(
                """
                SELECT t.amount, t.type, t.category, t.merchant, t.transaction_date
                FROM transactions t
                JOIN accounts a ON t.account_id = a.id
                WHERE a.user_id = %s
                ORDER BY t.transaction_date ASC
                LIMIT 200
                """,
                (uid,),
            )
            tx_rows = cur.fetchall()
            transactions = [
                {
                    "amount": float(r[0]),
                    "type": r[1],
                    "category": r[2] or "Khác",
                    "merchant": r[3] or "Giao dịch",
                    "transaction_date": r[4].isoformat() if hasattr(r[4], "isoformat") else str(r[4]),
                }
                for r in tx_rows
            ]
            return {
                "user_id": uid,
                "username": username,
                "full_name": full_name,
                "account_number": account_number,
                "current_balance": current_balance,
                "transactions": transactions,
            }
    finally:
        conn.close()


async def _load_user_financial_history(
    user_id: str,
    token: Optional[str] = None,
) -> Dict[str, Any]:
    """Lấy dữ liệu số dư và lịch sử giao dịch từ Backend API hoặc PostgreSQL (kèm fallback)."""
    # 1. Nếu có JWT Token, ưu tiên gọi Backend API thật
    if token:
        try:
            bal_res, tx_res = await asyncio.gather(
                backend_tools.get_balance(token),
                backend_tools.get_transactions(token, limit=100),
            )
            if isinstance(bal_res, dict) and isinstance(tx_res, list):
                return {
                    "user_id": user_id,
                    "username": user_id,
                    "account_number": bal_res.get("account_number", "1049283741"),
                    "current_balance": float(bal_res.get("balance", 52_450_000.0)),
                    "transactions": tx_res,
                    "data_source": "backend_api",
                }
        except Exception as api_err:
            print(f"[forecast] Không thể lấy dữ liệu qua Backend API ({api_err}), thử PostgreSQL...")

    # 2. Thử truy vấn trực tiếp PostgreSQL
    if DATABASE_URL:
        try:
            pg_data = await asyncio.wait_for(
                asyncio.to_thread(_fetch_user_history_from_pg_sync, user_id),
                timeout=2.5,
            )
            if pg_data:
                pg_data["data_source"] = "postgresql"
                return pg_data
        except Exception as pg_err:
            print(f"[forecast] Không thể lấy dữ liệu từ PostgreSQL ({pg_err}), dùng chuỗi baseline.")

    # 3. Fallback chuẩn theo user_id nếu chạy offline không có DB/token
    is_user2 = str(user_id).strip() in {"2", "customer2"}
    today = datetime.now().replace(hour=12, minute=0, second=0, microsecond=0)
    fallback_txs = []
    for day_offset, net_amt, cat in BASELINE_DAILY_NET_SERIES:
        scale = 0.45 if is_user2 else 1.0
        tx_date = today + timedelta(days=day_offset)
        fallback_txs.append(
            {
                "amount": abs(net_amt) * scale,
                "type": "CREDIT" if net_amt > 0 else "DEBIT",
                "category": cat,
                "merchant": cat,
                "transaction_date": tx_date.isoformat(),
            }
        )

    return {
        "user_id": user_id,
        "username": str(user_id),
        "account_number": "1049283742" if is_user2 else "1049283741",
        "current_balance": 18_200_000.0 if is_user2 else 52_450_000.0,
        "transactions": fallback_txs,
        "data_source": "baseline_fallback",
    }


def _build_daily_balance_series(
    current_balance: float,
    transactions: List[Dict[str, Any]],
    history_days: int = 30,
) -> List[Dict[str, Any]]:
    """Tái tạo chuỗi số dư theo ngày trong N ngày gần nhất để đưa vào mô hình Prophet."""
    today = datetime.now().date()
    start_date = today - timedelta(days=history_days - 1)
    daily_net: Dict[Any, float] = {
        start_date + timedelta(days=i): 0.0 for i in range(history_days)
    }

    for tx in transactions:
        raw_date = str(tx.get("transaction_date") or "")[:10]
        try:
            tx_date = datetime.strptime(raw_date, "%Y-%m-%d").date()
        except ValueError:
            continue
        if tx_date < start_date or tx_date > today:
            continue
        amt = float(tx.get("amount", 0) or 0)
        tx_type = str(tx.get("type", "DEBIT")).upper()
        signed = amt if tx_type == "CREDIT" else -amt
        daily_net[tx_date] = daily_net.get(tx_date, 0.0) + signed

    # Nội suy ngược từ số dư hiện tại về quá khứ để có chuỗi số dư liên tục
    dates_desc = sorted(daily_net.keys(), reverse=True)
    balances_by_date: Dict[Any, float] = {}
    running_bal = float(current_balance)
    for d in dates_desc:
        balances_by_date[d] = round(running_bal, 2)
        running_bal = max(0.0, running_bal - daily_net[d])

    return [
        {"ds": d.isoformat(), "y": balances_by_date[d]}
        for d in sorted(balances_by_date.keys())
    ]


def _run_prophet_or_statistical_forecast(
    daily_series: List[Dict[str, Any]],
    current_balance: float,
    confidence_level: float = 0.90,
    horizon_days: int = 30,
) -> Tuple[List[Dict[str, Any]], str]:
    """Chạy mô hình Prophet dự đoán 30 ngày tới kèm khoảng tin cậy (confidence interval)."""
    try:
        import pandas as pd
        from prophet import Prophet

        df = pd.DataFrame(daily_series)
        df["ds"] = pd.to_datetime(df["ds"])
        df["y"] = df["y"].astype(float)

        model = Prophet(
            interval_width=confidence_level,
            daily_seasonality=False,
            weekly_seasonality=True,
            yearly_seasonality=False,
            changepoint_prior_scale=0.15,
        )
        model.fit(df)
        future = model.make_future_dataframe(periods=horizon_days, freq="D")
        forecast_df = model.predict(future)

        today_str = datetime.now().date().isoformat()
        future_rows = forecast_df[forecast_df["ds"] > pd.to_datetime(today_str)].head(horizon_days)

        # Neo điểm đầu tiên khớp với số dư thực tế hôm nay
        first_pred = float(future_rows.iloc[0]["yhat"]) if len(future_rows) > 0 else current_balance
        anchor_offset = current_balance - first_pred

        points: List[Dict[str, Any]] = []
        for idx, (_, row) in enumerate(future_rows.iterrows(), start=1):
            dt_obj = row["ds"].to_pydatetime()
            pred = max(0.0, float(row["yhat"]) + anchor_offset)
            lower = max(0.0, float(row["yhat_lower"]) + anchor_offset)
            upper = max(pred, float(row["yhat_upper"]) + anchor_offset)
            if lower > pred:
                lower = pred * 0.96
            points.append(
                {
                    "day_index": idx,
                    "date": dt_obj.strftime("%Y-%m-%d"),
                    "timeLabel": f"Ngày {idx} ({dt_obj.strftime('%d/%m')})",
                    "shortLabel": dt_obj.strftime("%d/%m"),
                    "predicted": round(pred),
                    "lower": round(lower),
                    "upper": round(upper),
                    "range": [round(lower), round(upper)],
                    "note": _build_day_note(idx, dt_obj.weekday()),
                }
            )
        return points, "prophet"
    except Exception as prophet_err:
        # Fallback thống kê tuyến tính + mùa vụ theo ngày trong tuần khi môi trường chưa cài cmdstan/prophet
        print(f"[forecast] Chuyển sang fallback thống kê ({prophet_err})")
        ys = [float(p["y"]) for p in daily_series]
        n = max(1, len(ys))
        diffs = [ys[i] - ys[i - 1] for i in range(1, n)]
        avg_daily_drift = sum(diffs) / max(1, len(diffs)) if diffs else 150_000.0
        # Giới hạn độ dốc hợp lý theo quy mô số dư
        max_drift = max(250_000.0, current_balance * 0.012)
        avg_daily_drift = max(-max_drift * 0.5, min(max_drift, avg_daily_drift))

        if len(diffs) >= 2:
            mean_d = sum(diffs) / len(diffs)
            variance = sum((d - mean_d) ** 2 for d in diffs) / len(diffs)
            daily_std = max(math.sqrt(variance) * 0.35, current_balance * 0.008)
        else:
            daily_std = max(450_000.0, current_balance * 0.01)

        z_val = 1.96 if confidence_level >= 0.94 else 1.645
        today = datetime.now().date()
        points = []
        running = float(current_balance)

        for idx in range(1, horizon_days + 1):
            dt_obj = today + timedelta(days=idx)
            # Hiệu ứng mùa vụ: cuối tuần chi tiêu nhiều hơn nhẹ, đầu/cuối tháng có dòng tiền dương
            seasonal_shift = 0.0
            if dt_obj.weekday() in (5, 6):
                seasonal_shift = -current_balance * 0.006
            elif dt_obj.day in (1, 5, 10, 25):
                seasonal_shift = current_balance * 0.018

            running = max(0.0, running + avg_daily_drift + seasonal_shift)
            margin = z_val * daily_std * math.sqrt(idx) * 0.55
            lower = max(0.0, running - margin)
            upper = running + margin
            points.append(
                {
                    "day_index": idx,
                    "date": dt_obj.strftime("%Y-%m-%d"),
                    "timeLabel": f"Ngày {idx} ({dt_obj.strftime('%d/%m')})",
                    "shortLabel": dt_obj.strftime("%d/%m"),
                    "predicted": round(running),
                    "lower": round(lower),
                    "upper": round(upper),
                    "range": [round(lower), round(upper)],
                    "note": _build_day_note(idx, dt_obj.weekday()),
                }
            )
        return points, "time-series-fallback"


def _build_day_note(day_idx: int, weekday: int) -> str:
    if day_idx == 1:
        return "Dự báo ngay sau phiên giao dịch gần nhất"
    if weekday in (5, 6):
        return "Cuối tuần thường tăng chi tiêu ăn uống & giải trí"
    if day_idx in (7, 14, 21, 28):
        return "Mốc chu kỳ tuần — cân đối hóa đơn định kỳ"
    if day_idx == 30:
        return "Ước tính số dư chốt kỳ 30 ngày"
    return "Biến động dòng tiền dự kiến theo xu hướng lịch sử"


def _summarize_categories_and_flows(
    transactions: List[Dict[str, Any]],
    current_balance: float,
) -> Dict[str, Any]:
    """Tổng hợp thu/chi dự kiến 30 ngày tới và phân bổ theo danh mục từ lịch sử giao dịch."""
    category_totals: Dict[str, float] = {k: 0.0 for k in CATEGORY_METADATA}
    total_debit = 0.0
    total_credit = 0.0

    for tx in transactions:
        amt = float(tx.get("amount", 0) or 0)
        tx_type = str(tx.get("type", "DEBIT")).upper()
        if tx_type == "CREDIT":
            total_credit += amt
        else:
            total_debit += amt
            raw_cat = str(tx.get("category") or "").lower()
            if "ăn" in raw_cat or "nhà hàng" in raw_cat or "f&b" in raw_cat or "coffee" in raw_cat:
                category_totals["Ăn uống & Nhà hàng"] += amt
            elif "mua" in raw_cat or "shop" in raw_cat:
                category_totals["Mua sắm cá nhân"] += amt
            elif "hóa đơn" in raw_cat or "tiện ích" in raw_cat or "điện" in raw_cat:
                category_totals["Hóa đơn & Tiện ích"] += amt
            elif "xe" in raw_cat or "di chuyển" in raw_cat or "grab" in raw_cat:
                category_totals["Di chuyển & Xăng xe"] += amt
            elif "giải trí" in raw_cat or "du lịch" in raw_cat:
                category_totals["Giải trí & Du lịch"] += amt
            elif "y tế" in raw_cat or "sức khỏe" in raw_cat:
                category_totals["Y tế & Sức khỏe"] += amt
            else:
                category_totals["Mua sắm cá nhân"] += amt * 0.6
                category_totals["Ăn uống & Nhà hàng"] += amt * 0.4

    if total_debit <= 0:
        scale = max(0.3, current_balance / 100_000_000.0)
        category_totals = {
            "Ăn uống & Nhà hàng": round(4_200_000 * scale),
            "Mua sắm cá nhân": round(3_800_000 * scale),
            "Hóa đơn & Tiện ích": round(2_900_000 * scale),
            "Di chuyển & Xăng xe": round(1_800_000 * scale),
            "Giải trí & Du lịch": round(2_100_000 * scale),
            "Y tế & Sức khỏe": round(1_200_000 * scale),
        }
        total_debit = sum(category_totals.values())

    if total_credit <= 0:
        total_credit = round(max(18_000_000.0, total_debit * 1.15))

    category_forecast = []
    for name, meta in CATEGORY_METADATA.items():
        last_amt = round(category_totals.get(name, 0.0))
        if last_amt <= 0:
            last_amt = round(max(800_000.0, total_debit * 0.08))
        # Điều chỉnh nhẹ theo xu hướng tiết kiệm -4% ở ăn uống, +5% ở tiện ích
        factor = 0.96 if meta["id"] in ("fnb", "entertainment") else 1.04
        forecast_amt = round(last_amt * factor)
        category_forecast.append(
            {
                "id": meta["id"],
                "name": name,
                "forecastAmount": forecast_amt,
                "lastMonthAmount": last_amt,
                "color": meta["color"],
                "bgLight": meta["bgLight"],
            }
        )

    return {
        "projected_income_30d": round(total_credit),
        "projected_expense_30d": round(sum(item["forecastAmount"] for item in category_forecast)),
        "category_forecast": category_forecast,
    }


async def generate_cashflow_forecast(
    user_id: str = "customer",
    confidence_level: float = 0.90,
    token: Optional[str] = None,
) -> Dict[str, Any]:
    """Hàm chính tạo dự đoán dòng tiền 30 ngày tới kèm khoảng tin cậy."""
    history = await _load_user_financial_history(user_id=user_id, token=token)
    current_balance = float(history["current_balance"])
    transactions = history["transactions"]

    daily_series = _build_daily_balance_series(
        current_balance=current_balance,
        transactions=transactions,
        history_days=30,
    )

    points_30d, model_used = await asyncio.to_thread(
        _run_prophet_or_statistical_forecast,
        daily_series,
        current_balance,
        confidence_level,
        30,
    )

    today_anchor = {
        "day_index": 0,
        "date": datetime.now().strftime("%Y-%m-%d"),
        "timeLabel": f"Hiện tại ({datetime.now().strftime('%d/%m')})",
        "shortLabel": "Hôm nay",
        "predicted": round(current_balance),
        "lower": round(current_balance),
        "upper": round(current_balance),
        "range": [round(current_balance), round(current_balance)],
        "note": "Số dư thực tế tài khoản thanh toán",
    }
    full_chart_points = [today_anchor] + points_30d

    projected_end = points_30d[-1]["predicted"] if points_30d else round(current_balance)
    net_diff = round(projected_end - current_balance)
    pct_change = round((net_diff / current_balance * 100.0), 1) if current_balance > 0 else 0.0

    flow_summary = _summarize_categories_and_flows(transactions, current_balance)
    tx_count = len(transactions)

    if net_diff >= 0:
        ai_commentary = (
            f"Dựa trên phân tích {tx_count} giao dịch gần nhất bằng mô hình {model_used.upper()}, "
            f"dòng tiền ròng 30 ngày tới dự kiến tăng +{net_diff:,.0f} ₫ ({pct_change:+.1f}%). "
            "Số dư có thể giảm nhẹ vào các dịp cuối tuần nhưng vẫn giữ vùng an toàn cuối kỳ."
        )
    else:
        ai_commentary = (
            f"Dựa trên phân tích {tx_count} giao dịch gần nhất bằng mô hình {model_used.upper()}, "
            f"dòng tiền ròng 30 ngày tới dự kiến giảm {net_diff:,.0f} ₫ ({pct_change:+.1f}%). "
            "Bạn nên cân nhắc tiết giảm chi tiêu mua sắm không thiết yếu vào tuần thứ 3."
        )

    return {
        "user_id": str(history.get("username") or user_id),
        "account_number": history.get("account_number", "1049283741"),
        "current_balance": round(current_balance),
        "projected_end_balance": projected_end,
        "net_difference": net_diff,
        "percent_change": pct_change,
        "confidence_level": round(confidence_level * 100),
        "horizon_days": 30,
        "model_used": model_used,
        "data_source": history.get("data_source", "postgresql"),
        "transactions_analyzed": tx_count,
        "projected_income_30d": flow_summary["projected_income_30d"],
        "projected_expense_30d": flow_summary["projected_expense_30d"],
        "ai_commentary": ai_commentary,
        "forecast": full_chart_points,
        "category_forecast": flow_summary["category_forecast"],
    }
