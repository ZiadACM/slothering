---
name: verify
description: Checks that Even really works, by using it in a real browser. Run before saying any change is done, before each commit, and when asked "does it work?".
allowed-tools: Bash(node .claude/skills/verify/scripts/verify.cjs)
---
Run `node .claude/skills/verify/scripts/verify.cjs` from the project folder. It takes a few seconds and uses its own empty browser, so nobody's real list is touched.

- All `PASS`: say so and show the output.
- Any `FAIL`: the change is not done. Fix the cause, not the check, and run it again.
- "Cannot find module 'playwright'": run `npm install`, then `npx playwright install chromium`.

It does not check other browsers, or whether the page looks good. Look at a picture for that.
When you add something people will rely on, add a check for it to the script.
