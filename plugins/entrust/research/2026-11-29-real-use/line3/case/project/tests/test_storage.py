from datetime import date

from kopilka import storage


def test_parse_amount_accepts_comma_and_dot():
    assert storage.parse_amount("12,50") == 1250
    assert storage.parse_amount("12.50") == 1250
    assert storage.parse_amount("-300") == -30000


def test_list_by_month_without_leading_zero(tmp_path):
    conn = storage.connect(tmp_path / "k.db")
    storage.add(conn, 35000, "еда", day=date(2026, 3, 5))
    storage.add(conn, 9900, "связь", day=date(2026, 4, 1))
    assert [row[3] for row in storage.ops(conn, "2026-3")] == ["еда"]


def test_totals_on_empty_db(tmp_path):
    conn = storage.connect(tmp_path / "k.db")
    assert storage.totals_by_category(conn) == {}
