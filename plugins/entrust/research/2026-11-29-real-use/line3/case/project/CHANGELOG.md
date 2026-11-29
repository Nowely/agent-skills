# Changelog

Все заметные изменения kopilka записываются в этот файл.
Формат — [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/), версии — [SemVer](https://semver.org/lang/ru/).

## [Unreleased]

### Added

### Changed

### Fixed

- `kopilka report` больше не падает на пустой базе.
- `kopilka list --month` принимает месяц без ведущего нуля (`2026-3`).

## [0.4.1] - 2026-09-14

### Fixed

- Суммы с запятой (`12,50`) снова разбираются правильно.

## [0.4.0] - 2026-08-30

### Added

- Категории операций и `kopilka report --by category`.

### Changed

- База по умолчанию переехала в `~/.local/share/kopilka/kopilka.db`.

## [0.3.0] - 2026-07-02

### Added

- Первая публичная версия: `add`, `list`, `report`.

[Unreleased]: https://github.com/kopilka-app/kopilka/compare/v0.4.1...HEAD
[0.4.1]: https://github.com/kopilka-app/kopilka/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/kopilka-app/kopilka/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/kopilka-app/kopilka/releases/tag/v0.3.0
