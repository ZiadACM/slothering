---
name: verify
description: Runs csv-diff for real on small sample files and checks that it reports exactly the right changes. Use after any change, before saying work is done, and before committing.
allowed-tools: Bash(python3 .claude/skills/verify/scripts/verify.py)
---

# Verify csv-diff

1. Run `python3 .claude/skills/verify/scripts/verify.py`. It takes about 2 seconds.
2. If a line says FAIL, read the reason, fix the project, and run it again. Change the check itself only when the tool is meant to behave differently now, and say so.
3. Try the thing you just changed yourself, the way a person would. The script covers the main paths and may not reach your change. Make two small files in a temporary folder and run `.venv/bin/csv-diff one.csv two.csv --key=id`.
4. Report the script's output and what you saw in step 3. If something could not be checked, say that. Do not call it a pass.

The older tests are a useful extra: `.venv/bin/python -m pytest`. They call the code directly, so they can pass while the real command is broken.

## Needs

Run once: `python3 -m venv .venv` and then `.venv/bin/pip install -e '.[test]'`. This puts what the tool needs in a folder inside the project and nowhere else.

## What it checks

- Changed, added and removed rows are found, and unchanged rows are left out
- Matching files give no output
- `--json` gives the same answer as data
- Tab, semicolon and JSON files work
- Added and removed columns are reported
- The files being compared are never changed
- A missing file gets a clear message
- It works when used from Python

`KNOWN BUG` lines are problems the owner knows about and has not asked to fix. They do not fail the check. When one is fixed, the check asks you to move it to the normal list.

## What it does not check

- `--show-unchanged`, `--extra`, `--singular` and `--plural`
- Very large files
- The Docker image
