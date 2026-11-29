"""Командная строка kopilka."""

import argparse
import sys

from kopilka import __version__, storage


def money(cents: int) -> str:
    return f"{cents / 100:.2f}".replace(".", ",")


def cmd_add(args) -> int:
    conn = storage.connect()
    op_id = storage.add(conn, storage.parse_amount(args.amount), args.category, args.note)
    print(f"#{op_id} записано")
    return 0


def cmd_list(args) -> int:
    conn = storage.connect()
    for op_id, day, cents, category, note in storage.ops(conn, args.month):
        print(f"{op_id:>4}  {day}  {money(cents):>10}  {category}  {note}".rstrip())
    return 0


def cmd_report(args) -> int:
    conn = storage.connect()
    totals = storage.totals_by_category(conn)
    if not totals:
        print("операций пока нет")
        return 0
    for category, cents in totals.items():
        print(f"{category:<16} {money(cents):>10}")
    print(f"{'итого':<16} {money(sum(totals.values())):>10}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="kopilka", description="Учёт личных расходов")
    parser.add_argument("--version", action="version", version=f"kopilka {__version__}")
    sub = parser.add_subparsers(dest="command", required=True)

    p_add = sub.add_parser("add", help="записать операцию")
    p_add.add_argument("amount")
    p_add.add_argument("--category", default="прочее")
    p_add.add_argument("--note", default="")
    p_add.set_defaults(func=cmd_add)

    p_list = sub.add_parser("list", help="показать операции")
    p_list.add_argument("--month", help="ГГГГ-ММ")
    p_list.set_defaults(func=cmd_list)

    p_report = sub.add_parser("report", help="итоги по категориям")
    p_report.add_argument("--by", choices=["category"], default="category")
    p_report.set_defaults(func=cmd_report)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
