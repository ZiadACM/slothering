---
name: verify
description: Opens every finished Muddy Paws document and checks it against the fact sheet. Run after any change, before saying work is done, and before each commit.
allowed-tools: Bash(python3 .claude/skills/verify/scripts/verify.py)
---
1. After changing a fact or wording, run `node build.cjs` to make the files again.
2. Run `python3 .claude/skills/verify/scripts/verify.py`. On `FAIL`, fix the document or the fact, not the check.
3. Turn the changed pages into pictures and look at them.
4. Report the output. `NEEDS YOU` lines are facts only the owner has. Never fill one in with a guess.

Needs: Node with the `docx` package, LibreOffice, pandoc, and Poppler (`pdftotext`).

It does not check whether the writing is good or the terms are legally sound.
