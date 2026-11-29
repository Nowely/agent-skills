import re
import tomllib
from pathlib import Path

import kopilka

ROOT = Path(__file__).resolve().parent.parent


def test_pyproject_matches_package():
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    assert pyproject["project"]["version"] == kopilka.__version__


def test_changelog_top_release_matches_package():
    text = (ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
    released = re.findall(r"^## \[(\d+\.\d+\.\d+)\] - \d{4}-\d{2}-\d{2}$", text, re.M)
    assert released, "в CHANGELOG.md нет ни одной выпущенной версии"
    assert released[0] == kopilka.__version__
