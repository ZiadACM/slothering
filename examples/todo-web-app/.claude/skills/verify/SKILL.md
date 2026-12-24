---
name: verify
description: Runs the to-do app for real in a browser and checks that adding, ticking, deleting and saving items still work. Use after any change, before saying work is done, and before committing.
allowed-tools: Bash(node .claude/skills/verify/scripts/verify.cjs)
---

# Verify the to-do app

1. Run `node .claude/skills/verify/scripts/verify.cjs`. It takes about 3 seconds, or up to 40 when things are broken.
2. If a line says FAIL, read the reason, fix the project, and run it again. The first FAIL is usually the real cause, because later steps build on it. Change the check itself only when the app is meant to behave differently now, and say so.
3. Try the thing you just changed yourself, the way a person would. The script covers the main paths and may not reach your change. To run the app on throwaway data: `SQLITE_DB_LOCATION=/tmp/todo-try/todo.db node src/index.js`, then open http://localhost:3000.
4. Report the script's output and what you saw in step 3. If something could not be checked, say that. Do not call it a pass.

## Needs

Run `npm install` once, then `npx playwright install chromium` once. The second one downloads the browser the check clicks through.

## What it checks

- An empty list says so
- Adding items shows them, in order
- Ticking and un-ticking changes only that item, and is saved
- Deleting removes only that item
- The list and the ticks survive a restart
- Code typed as an item is shown as text and does not run
- No errors on the page

It uses its own temporary list and its own port, so the real list is safe and the real app can stay open.

## What it does not check

- How the page looks (colours, spacing, phone screens)
- The MySQL option. It only tests the normal SQLite storage.
- The tests in `spec/`. They need Jest, which is not installed. **Do not run them without setting `SQLITE_DB_LOCATION` to a temporary file. They delete the real list.**
