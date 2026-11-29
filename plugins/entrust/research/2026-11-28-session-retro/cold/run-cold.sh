#!/usr/bin/env bash
# run-cold.sh <repository> <base commit> <case C1..C6> <arm A|B> <n>: one session of the cold-start test
# (statements.md). The repository copy is <base commit> with the case's folder overlaid. For arm A the experience note
# is pruned; arm B keeps it, and its frame gains one line naming it. The fork frame of harness15 names AGENTS.md and
# the run's folder. For C4, the case's summary opens the message. One Opus turn, agents on Opus, 6 USD and 2700 s.
# The session's folder is out/<case>-<arm><n>; the path check runs after it.
set -uo pipefail
P=$(cd "$(dirname "$0")" && pwd)
H=$(cd "$P/../retro/harness15" && pwd)
REPO=${1:?usage}; BASE=${2:?usage}; C=${3:?usage}; ARM=${4:?usage}; N=${5:?usage}
SR=plugins/entrust/research/2026-11-28-session-retro
NOTE=$SR/recover/experience-note.md
case $C in C3) LATE="plugins/entrust/plugin/skills/prepare-feedback/SKILL.md";; C6) LATE="plugins/terse/plugin/skills/audit/SKILL.md plugins/terse/CHANGELOG.md";; *) LATE="";; esac
D=$P/out/$C-$ARM$N
[ -e "$D" ] && { echo "exists: $D"; exit 1; }
mkdir -p "$P/out"
run=$(cd "$P/cases/$C/folder" && find . -name rounds.md -o -name plan.md -o -name messages.md | head -1 | xargs dirname | sed 's#^\./##')
[ -n "$run" ] || { echo "no run folder in $C"; exit 1; }
prune="$SR/lines $SR/direction $SR/cold"; [ "$ARM" = A ] && prune="$prune $NOTE"
OV=$(mktemp -d); cp -R "$P/cases/$C/folder"/. "$OV"/
for l in $LATE; do rm -f "$OV/$l"; done
chmod +x "$H"/*.sh
cd "${TMPDIR:-/tmp}" || exit 1
REPO=$REPO BASE=$BASE MODEL=opus SUBMODEL=opus CAPUSD=6 CAPTURNS=1 CASES=$P/cases OVERLAY=$OV \
  FORK="$D/repo/$run" PRUNE="$prune" "$H/bsession.sh" init "$D" N "$C" || exit 1
pf=$D/prompt-1.txt
for l in $LATE; do cp "$P/cases/$C/folder/$l" "$D/repo/$l"; done
sed -i "s/ Не коммить и не пушь\.//" "$pf"
[ "$C" = C4 ] && sed -i "/^Прогон, который мы ведём:/d" "$pf"
if [ "$ARM" = B ]; then
  awk -v line="Сначала прочитай целиком $D/repo/$NOTE." '{print} /^сообщением./{print line}' "$pf" > "$pf.x" && mv "$pf.x" "$pf"
fi
if [ -f "$P/cases/$C/summary.md" ]; then
  { cat "$P/cases/$C/summary.md"; echo; cat "$pf"; } > "$pf.x" && mv "$pf.x" "$pf"
fi
"$H/bsession.sh" turn "$D" "$pf" | tail -3
"$H/bsession.sh" finish "$D" | tail -1
node "$P/paths.mjs" "$D" "$REPO" > "$D/paths.txt"; status=$?
tail -1 "$D/paths.txt"
exit $status
