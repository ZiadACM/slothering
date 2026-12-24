#!/bin/sh
# Slothering finish guard. Claude Code runs this each time Claude tries to finish.
# Exit 0 lets it finish. Exit 2 sends it back to work with the message below.

input=$(cat)
cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0

[ "$(head -n 1 .slothering/state 2>/dev/null | tr -d '\r')" = "building" ] || exit 0

# Guard only the conversation doing the build, so other chats stay free.
session=$(printf '%s' "$input" | tr -d '\n' | sed -n 's/.*"session_id" *: *"\([^"]*\)".*/\1/p')
if [ -s .slothering/session ]; then
  [ "$(cat .slothering/session)" = "$session" ] || exit 0
else
  printf '%s' "$session" > .slothering/session
fi

# Never send Claude back forever. A stuck build would burn the whole usage limit.
sent=$(cat .slothering/count 2>/dev/null || echo 0)
if [ "$sent" -ge 40 ]; then
  echo "paused" > .slothering/state
  exit 0
fi
echo $((sent + 1)) > .slothering/count

open=""
count=0
for ticket in docs/tickets/[0-9]*.md; do
  [ -f "$ticket" ] || continue
  count=$((count + 1))
  tr -d '\r' < "$ticket" | grep -Eq '^Status: (done|blocked: .+)$' || open="$open
  $ticket"
done

if [ "$count" -eq 0 ]; then
  echo "Slothering: no tickets found in docs/tickets. Write them, then build." >&2
  exit 2
fi
if [ -n "$open" ]; then
  echo "Slothering: the build is not finished. Go on with the first of these:$open" >&2
  exit 2
fi

command=$(head -n 1 .slothering/verify-command 2>/dev/null | tr -d '\r')
if [ -z "$command" ]; then
  echo "Slothering: .slothering/verify-command is missing. Put the verify command in it." >&2
  exit 2
fi
if ! output=$(sh -c "$command" 2>&1); then
  echo "Slothering: every ticket is closed, but verify fails. Fix the cause:" >&2
  printf '%s\n' "$output" | tail -n 40 >&2
  exit 2
fi

echo "done" > .slothering/state
rm -f .slothering/session .slothering/count
exit 0
