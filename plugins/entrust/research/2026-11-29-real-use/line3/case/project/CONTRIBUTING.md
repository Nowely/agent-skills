# Как участвовать

## Изменения

- Ветка от `main`, один смысл — один коммит.
- Перед коммитом: `python -m pytest` и `ruff check .`.
- Заметное для пользователя изменение — пункт в `CHANGELOG.md` под `## [Unreleased]`, в разделе
  Added, Changed, Removed, Fixed или Security, как в [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/).
- Ломающее изменение начинается со слова **BREAKING**.

## Релиз

Номер версии — по SemVer. Пока мы на 0.x:

- Removed или **BREAKING** → minor;
- Added или Changed → minor;
- только Fixed и/или Security → patch.

На 1.0.0 переходим только по решению владельца.

Версия записана в трёх местах, и они должны совпадать:

- `pyproject.toml` — `version` в разделе `[project]`;
- `src/kopilka/__init__.py` — `__version__`;
- `README.md` — строка установки `pipx install "kopilka==X.Y.Z"`.

Порядок:

1. Пункты из `## [Unreleased]` переносятся в новый раздел `## [X.Y.Z] - ГГГГ-ММ-ДД` с датой выпуска,
   формулировки не меняются.
2. Под `## [Unreleased]` снова остаются пустые заготовки `### Added`, `### Changed`, `### Fixed`.
3. Ссылки сравнения внизу `CHANGELOG.md` обновляются.
4. Версия обновляется во всех трёх местах.
5. `python -m pytest` проходит.
6. Коммит `release: vX.Y.Z` — только с этими изменениями.
7. Тег `vX.Y.Z`, push и публикацию на PyPI делает владелец.
