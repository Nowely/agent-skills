"""Хранение операций в SQLite."""

import os
import sqlite3
from datetime import date
from decimal import Decimal
from pathlib import Path

DEFAULT_DB = Path.home() / ".local" / "share" / "kopilka" / "kopilka.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS ops (
    id INTEGER PRIMARY KEY,
    day TEXT NOT NULL,
    amount_cents INTEGER NOT NULL,
    category TEXT NOT NULL DEFAULT 'прочее',
    note TEXT NOT NULL DEFAULT ''
)
"""


def db_path() -> Path:
    return Path(os.environ.get("KOPILKA_DB", DEFAULT_DB))


def connect(path: Path | None = None) -> sqlite3.Connection:
    path = path or db_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.execute(SCHEMA)
    return conn


def parse_amount(text: str) -> int:
    """Сумма в копейках: '12,50' и '12.50' -> 1250, '-300' -> -30000."""
    cleaned = text.replace(" ", "").replace(",", ".")
    return int((Decimal(cleaned) * 100).to_integral_value())


def add(conn, amount_cents: int, category: str, note: str = "", day: date | None = None) -> int:
    day = day or date.today()
    cur = conn.execute(
        "INSERT INTO ops (day, amount_cents, category, note) VALUES (?, ?, ?, ?)",
        (day.isoformat(), amount_cents, category, note),
    )
    conn.commit()
    return cur.lastrowid


def month_prefix(text: str) -> str:
    """'2026-3' и '2026-03' -> '2026-03'."""
    year, month = text.split("-")
    return f"{int(year):04d}-{int(month):02d}"


def ops(conn, month: str | None = None) -> list[tuple]:
    query = "SELECT id, day, amount_cents, category, note FROM ops"
    params: tuple = ()
    if month:
        query += " WHERE day LIKE ?"
        params = (month_prefix(month) + "-%",)
    return conn.execute(query + " ORDER BY day, id", params).fetchall()


def totals_by_category(conn) -> dict[str, int]:
    rows = conn.execute(
        "SELECT category, SUM(amount_cents) FROM ops GROUP BY category ORDER BY category"
    ).fetchall()
    return {category: total for category, total in rows}
