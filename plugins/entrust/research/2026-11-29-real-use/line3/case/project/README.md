# kopilka

Учёт личных расходов в терминале. Данные хранятся локально в SQLite, без облака и регистрации.

## Установка

```sh
pipx install "kopilka==0.4.1"
```

## Использование

```sh
kopilka add 350 --category еда --note "обед"
kopilka add 12,50 --category кофе
kopilka list --month 2026-11
kopilka report --by category
```

База лежит в `~/.local/share/kopilka/kopilka.db`; другой путь задаётся переменной `KOPILKA_DB`.

## Разработка

```sh
python -m venv .venv && . .venv/bin/activate
pip install -e ".[dev]"
python -m pytest
ruff check .
```

Как выпускается версия — в [CONTRIBUTING.md](CONTRIBUTING.md#релиз).
