"""Background Worker cho VietDigiBank (FR-05a, FR-05b).

Sử dụng APScheduler để chạy các tác vụ định kỳ:
- Job 1 (Mỗi 5 phút): Quét giao dịch mới, phát hiện bất thường (Z-score > 3 hoặc giao dịch đêm 0h-5h)
  và ghi cảnh báo vào bảng `alerts`.
- Job 2 (Mỗi ngày): Kiểm tra tổng chi tiêu tháng so với hạn mức ngân sách,
  gửi thông báo vào bảng `alerts` khi chi tiêu vượt 80% hoặc 100% hạn mức.
"""

import argparse
import logging
import math
import os
import sys
from collections import defaultdict
from datetime import datetime
from typing import Any, Dict, List, Optional

from apscheduler.schedulers.blocking import BlockingScheduler
from apscheduler.triggers.cron import CronTrigger
from apscheduler.triggers.interval import IntervalTrigger
import psycopg2

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [worker] [%(levelname)s] %(message)s",
)
logger = logging.getLogger("vietdigibank.worker")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:postgres@db:5432/vietdigibank",
)
DEFAULT_MONTHLY_BUDGET_VND = float(
    os.getenv("DEFAULT_MONTHLY_BUDGET_VND", "15000000")
)
ZSCORE_THRESHOLD = float(os.getenv("ANOMALY_ZSCORE_THRESHOLD", "3.0"))


def _get_sync_dsn(db_url: str = DATABASE_URL) -> str:
    return db_url.replace("postgresql+asyncpg://", "postgresql://")


def ensure_alerts_table_exists(conn: Any) -> None:
    """Đảm bảo bảng alerts tồn tại nếu worker khởi chạy trước Alembic."""
    with conn.cursor() as cur:
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS alerts (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                account_id INTEGER REFERENCES accounts(id) ON DELETE CASCADE,
                transaction_id INTEGER REFERENCES transactions(id) ON DELETE SET NULL,
                alert_type VARCHAR(50) NOT NULL,
                severity VARCHAR(20) NOT NULL DEFAULT 'medium',
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                amount NUMERIC(18, 2),
                category VARCHAR(80),
                status VARCHAR(30) NOT NULL DEFAULT 'new',
                dedup_key VARCHAR(120) UNIQUE,
                created_at TIMESTAMP NOT NULL DEFAULT NOW()
            );
            """
        )
    conn.commit()


def _parse_tx_datetime(val: Any) -> datetime:
    if isinstance(val, datetime):
        return val
    raw = str(val).replace("Z", "+00:00")
    return datetime.fromisoformat(raw)


def _compute_zscore(target_amount: float, other_amounts: List[float]) -> Optional[float]:
    """Tính Z-score của giao dịch so với các giao dịch lịch sử còn lại."""
    if len(other_amounts) < 3:
        return None
    mean_val = sum(other_amounts) / len(other_amounts)
    variance = sum((x - mean_val) ** 2 for x in other_amounts) / len(other_amounts)
    std_val = math.sqrt(variance)
    if std_val <= 1e-6:
        return (target_amount - mean_val) / 1.0 if target_amount > mean_val else 0.0
    return (target_amount - mean_val) / std_val


def detect_anomalous_transactions(
    transactions: List[Dict[str, Any]],
    z_threshold: float = ZSCORE_THRESHOLD,
) -> List[Dict[str, Any]]:
    """Phát hiện giao dịch bất thường theo quy tắc FR-05a:
    1. Z-score > 3.0 đối với số tiền chi tiêu (DEBIT)
    2. Giao dịch thực hiện trong khung giờ đêm 0h-5h sáng (0 <= hour < 5)
    """
    grouped: Dict[int, List[Dict[str, Any]]] = defaultdict(list)
    for tx in transactions:
        uid = int(tx.get("user_id") or 0)
        grouped[uid].append(tx)

    detected_alerts: List[Dict[str, Any]] = []

    for uid, user_txs in grouped.items():
        debit_txs = [
            t for t in user_txs if str(t.get("type", "DEBIT")).upper() == "DEBIT"
        ]

        for tx in user_txs:
            tx_id = int(tx["id"])
            acc_id = tx.get("account_id")
            amount = float(tx.get("amount") or 0.0)
            merchant = tx.get("merchant") or "Giao dịch chưa xác định"
            tx_dt = _parse_tx_datetime(tx["transaction_date"])
            tx_type = str(tx.get("type", "DEBIT")).upper()

            reasons: List[str] = []
            alert_type = ""

            # Kiểm tra khung giờ đêm (0h - 5h sáng)
            is_night_tx = 0 <= tx_dt.hour < 5
            if is_night_tx:
                reasons.append(f"phát sinh vào khung giờ đêm ({tx_dt.strftime('%H:%M')})")
                alert_type = "night_transaction"

            # Kiểm tra Z-score > 3 cho giao dịch DEBIT
            z_score: Optional[float] = None
            if tx_type == "DEBIT":
                other_amounts = [
                    float(o.get("amount") or 0.0)
                    for o in debit_txs
                    if int(o["id"]) != tx_id
                ]
                z_score = _compute_zscore(amount, other_amounts)
                if z_score is not None and z_score > z_threshold:
                    reasons.append(f"Z-score = {z_score:.2f} > {z_threshold:.1f}")
                    alert_type = "anomaly_zscore"

            if not reasons:
                continue

            severity = (
                "high"
                if (z_score is not None and z_score > z_threshold) or amount >= 20_000_000
                else "medium"
            )
            title = (
                "Cảnh báo giao dịch bất thường (Z-score cao)"
                if alert_type == "anomaly_zscore"
                else "Cảnh báo giao dịch ban đêm (0h-5h)"
            )
            message = (
                f"Phát hiện giao dịch {amount:,.0f} VND tại {merchant} "
                f"({', '.join(reasons)})."
            )

            detected_alerts.append(
                {
                    "user_id": uid or None,
                    "account_id": acc_id,
                    "transaction_id": tx_id,
                    "alert_type": alert_type,
                    "severity": severity,
                    "title": title,
                    "message": message,
                    "amount": amount,
                    "category": tx.get("category") or "Cảnh báo giao dịch",
                    "dedup_key": f"tx-{tx_id}-anomaly",
                }
            )

    return detected_alerts


def evaluate_user_budgets(
    spending_summaries: List[Dict[str, Any]],
    default_budget: float = DEFAULT_MONTHLY_BUDGET_VND,
) -> List[Dict[str, Any]]:
    """Kiểm tra mức chi tiêu so với hạn mức ngân sách (FR-05b):
    - Vượt >= 100%: cảnh báo mức độ high (budget_100)
    - Vượt >= 80%: cảnh báo mức độ medium (budget_80)
    """
    budget_alerts: List[Dict[str, Any]] = []

    for row in spending_summaries:
        uid = int(row["user_id"])
        username = row.get("username") or f"user_{uid}"
        acc_id = row.get("account_id")
        month_key = row["month_key"]
        total_spent = float(row.get("total_spent") or 0.0)
        budget_limit = float(row.get("budget_limit") or default_budget)

        if budget_limit <= 0:
            continue

        ratio = total_spent / budget_limit
        pct = ratio * 100.0

        if ratio >= 1.0:
            budget_alerts.append(
                {
                    "user_id": uid,
                    "account_id": acc_id,
                    "transaction_id": None,
                    "alert_type": "budget_100",
                    "severity": "high",
                    "title": "Cảnh báo vượt 100% hạn mức ngân sách tháng",
                    "message": (
                        f"Tài khoản {username} đã chi tiêu {total_spent:,.0f} VND trong tháng {month_key}, "
                        f"đạt {pct:.1f}% hạn mức {budget_limit:,.0f} VND (vượt 100%)."
                    ),
                    "amount": total_spent,
                    "category": "Cảnh báo ngân sách",
                    "dedup_key": f"budget-{uid}-{month_key}-100",
                }
            )
        elif ratio >= 0.8:
            budget_alerts.append(
                {
                    "user_id": uid,
                    "account_id": acc_id,
                    "transaction_id": None,
                    "alert_type": "budget_80",
                    "severity": "medium",
                    "title": "Nhắc nhở chi tiêu chạm ngưỡng 80% hạn mức",
                    "message": (
                        f"Tài khoản {username} đã chi tiêu {total_spent:,.0f} VND trong tháng {month_key}, "
                        f"đạt {pct:.1f}% hạn mức {budget_limit:,.0f} VND (vượt 80%)."
                    ),
                    "amount": total_spent,
                    "category": "Cảnh báo ngân sách",
                    "dedup_key": f"budget-{uid}-{month_key}-80",
                }
            )

    return budget_alerts


def _persist_alerts_sync(conn: Any, alerts: List[Dict[str, Any]], mark_tx_suspicious: bool = False) -> int:
    """Lưu danh sách cảnh báo vào bảng alerts (idempotent theo dedup_key)."""
    inserted = 0
    with conn.cursor() as cur:
        for item in alerts:
            cur.execute(
                """
                INSERT INTO alerts (
                    user_id, account_id, transaction_id, alert_type, severity,
                    title, message, amount, category, status, dedup_key, created_at
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, 'new', %s, NOW())
                ON CONFLICT (dedup_key) DO NOTHING
                """,
                (
                    item["user_id"],
                    item["account_id"],
                    item["transaction_id"],
                    item["alert_type"],
                    item["severity"],
                    item["title"],
                    item["message"],
                    item["amount"],
                    item["category"],
                    item["dedup_key"],
                ),
            )
            if cur.rowcount and cur.rowcount > 0:
                inserted += 1

            if mark_tx_suspicious and item["transaction_id"] is not None:
                cur.execute(
                    "UPDATE transactions SET is_suspicious = TRUE WHERE id = %s",
                    (item["transaction_id"],),
                )
    conn.commit()
    return inserted


def scan_new_transactions_job() -> int:
    """Job 1 (mỗi 5 phút): Quét giao dịch mới, phát hiện Z-score > 3 hoặc giao dịch đêm 0h-5h."""
    logger.info("Bắt đầu Job 1: Quét giao dịch bất thường (Z-score > 3 / 0h-5h)...")
    try:
        conn = psycopg2.connect(_get_sync_dsn(), connect_timeout=5)
    except Exception as conn_err:
        logger.warning(f"Không thể kết nối PostgreSQL trong Job 1: {conn_err}")
        return 0

    try:
        ensure_alerts_table_exists(conn)
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT t.id, a.user_id, t.account_id, t.amount, t.type,
                       t.merchant, t.category, t.transaction_date
                FROM transactions t
                JOIN accounts a ON t.account_id = a.id
                ORDER BY t.transaction_date DESC
                LIMIT 500
                """
            )
            rows = cur.fetchall()

        txs = [
            {
                "id": r[0],
                "user_id": r[1],
                "account_id": r[2],
                "amount": float(r[3]),
                "type": r[4],
                "merchant": r[5],
                "category": r[6],
                "transaction_date": r[7],
            }
            for r in rows
        ]
        alerts = detect_anomalous_transactions(txs)
        inserted = _persist_alerts_sync(conn, alerts, mark_tx_suspicious=True)
        logger.info(
            f"Hoàn tất Job 1: Đã kiểm tra {len(txs)} giao dịch, phát hiện {len(alerts)} bất thường, thêm mới {inserted} cảnh báo."
        )
        return inserted
    except Exception as err:
        logger.error(f"Lỗi thực thi Job 1: {err}")
        conn.rollback()
        return 0
    finally:
        conn.close()


def check_daily_budgets_job() -> int:
    """Job 2 (mỗi ngày): Kiểm tra chi tiêu tháng so với hạn mức ngân sách 80% / 100%."""
    logger.info("Bắt đầu Job 2: Kiểm tra hạn mức ngân sách hàng ngày...")
    try:
        conn = psycopg2.connect(_get_sync_dsn(), connect_timeout=5)
    except Exception as conn_err:
        logger.warning(f"Không thể kết nối PostgreSQL trong Job 2: {conn_err}")
        return 0

    try:
        ensure_alerts_table_exists(conn)
        now = datetime.now()
        month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        month_key = now.strftime("%Y-%m")

        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT u.id, u.username, MIN(a.id) AS account_id,
                       COALESCE(SUM(t.amount), 0) AS total_spent
                FROM users u
                JOIN accounts a ON a.user_id = u.id
                LEFT JOIN transactions t
                    ON t.account_id = a.id
                   AND t.type = 'DEBIT'
                   AND t.transaction_date >= %s
                WHERE u.role = 'customer'
                GROUP BY u.id, u.username
                """,
                (month_start,),
            )
            rows = cur.fetchall()

        summaries = [
            {
                "user_id": r[0],
                "username": r[1],
                "account_id": r[2],
                "month_key": month_key,
                "total_spent": float(r[3] or 0.0),
                "budget_limit": DEFAULT_MONTHLY_BUDGET_VND,
            }
            for r in rows
        ]
        alerts = evaluate_user_budgets(summaries)
        inserted = _persist_alerts_sync(conn, alerts, mark_tx_suspicious=False)
        logger.info(
            f"Hoàn tất Job 2: Đã kiểm tra ngân sách cho {len(summaries)} khách hàng, thêm mới {inserted} cảnh báo."
        )
        return inserted
    except Exception as err:
        logger.error(f"Lỗi thực thi Job 2: {err}")
        conn.rollback()
        return 0
    finally:
        conn.close()


def create_scheduler() -> BlockingScheduler:
    """Khởi tạo APScheduler với 2 job định kỳ theo yêu cầu FR-05a & FR-05b."""
    scheduler = BlockingScheduler(timezone="Asia/Ho_Chi_Minh")

    # Job 1: Quét giao dịch mới mỗi 5 phút
    scheduler.add_job(
        scan_new_transactions_job,
        trigger=IntervalTrigger(minutes=5),
        id="scan_new_transactions_5m",
        name="Quét giao dịch bất thường mỗi 5 phút (FR-05a)",
        replace_existing=True,
    )

    # Job 2: Kiểm tra ngân sách mỗi ngày lúc 08:00 sáng
    scheduler.add_job(
        check_daily_budgets_job,
        trigger=CronTrigger(hour=8, minute=0),
        id="check_daily_budgets_1d",
        name="Kiểm tra ngân sách vượt 80%/100% mỗi ngày (FR-05b)",
        replace_existing=True,
    )
    return scheduler


def main() -> None:
    parser = argparse.ArgumentParser(description="VietDigiBank Background Worker")
    parser.add_argument(
        "--run-once",
        action="store_true",
        help="Chạy ngay cả 2 job một lần rồi thoát (dùng cho kiểm thử).",
    )
    args = parser.parse_args()

    if args.run_once:
        scan_new_transactions_job()
        check_daily_budgets_job()
        sys.exit(0)

    # Chạy khởi động ban đầu để tạo bảng alerts và đồng bộ trạng thái ngay lập tức
    logger.info("Khởi động VietDigiBank Background Worker (APScheduler)...")
    scan_new_transactions_job()
    check_daily_budgets_job()

    scheduler = create_scheduler()
    logger.info("Scheduler đã sẵn sàng: Job 1 (mỗi 5 phút), Job 2 (hàng ngày 08:00).")
    try:
        scheduler.start()
    except (KeyboardInterrupt, SystemExit):
        logger.info("Đã dừng Background Worker an toàn.")


if __name__ == "__main__":
    main()
