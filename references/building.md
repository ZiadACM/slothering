# Working without the person

Contents: Tickets · The loop · Bugs · When stuck · Fresh eyes · The finish guard

## Tickets

One file each in `docs/tickets/`, named `01-add-an-expense.md` and so on:

```markdown
# 01 Add an expense

Status: todo
Needs: nothing

**What the person can do after this:** [one or two sentences]

**Done when:**
- [ ] [something you can see or measure]
- [ ] [what happens with a wrong or empty input]
```

`Status` is one of `todo`, `doing`, `done`, or `blocked: [reason]`. Write it exactly like that, because the finish guard reads it.

- Each ticket is a thin slice that works from screen to saved data. "Make all the screens" is a bad ticket. "Add an expense and see it in the list" is a good one.
- For documents, each ticket is one finished document, or one finished chapter of a long one. The first ticket is a fact sheet: every name, date, price and number in one place, so that all the documents agree.
- For a video or a set of designs, start with the fact sheet and the script or logo, because everything after it depends on that. `project-kinds.md` has an example for each kind.
- For something with code, the first ticket gets the smallest real version running.
- Order them so that the result is useful after every ticket. If the work stops halfway, the person still has something.
- Few, fuller tickets beat many tiny ones, because each helper has to read the project again. Most first versions need three to seven. If you have more than ten, the plan is too big. Move the extras to `docs/tickets/later.md`.
- The last ticket is always "Fresh eyes".

## The loop

**The files are the memory.** Helpers cannot see this conversation or each other. Anything the next one must know belongs in the docs, `docs/DECISIONS.md` or the ticket, never only in a message.

For each ticket, in order, the foreman (you) does this:

1. Start one new helper agent in the foreground and wait for it. Give it the brief below.
2. When it returns, check for yourself. Do not take its word for it:
   - run the whole verify script
   - `git status` is clean, and the ticket says `done` or `blocked: ...`
   - `git diff` of the verify script since the last ticket only adds checks. A changed or removed older check means behaviour changed: send it back.
3. If something is wrong, start one new helper with the exact failure. If that one fails too, follow "When stuck".
4. Take the next ticket. Do not read the helper's code or long output here. Keeping this conversation small is the point.

If a helper stops because of a usage limit or an error, its work is not lost. Start a new helper for the same ticket and tell it to look at the unsaved changes first.

If the plan has three tickets or fewer, or helpers are not available, do the steps yourself. A helper has to read everything again, which is not worth it for a tiny job.

### The helper's brief

```
Do ticket docs/tickets/NN-name.md and nothing else. Nobody can answer questions.
Read first: CLAUDE.md, docs/PRODUCT.md, docs/DESIGN.md, docs/SECURITY.md,
docs/DECISIONS.md, .claude/skills/my-way/SKILL.md, then the ticket. Follow "Each ticket", "Bugs" and "When stuck" in
[full path to this building.md]. Use these skills: [full paths of their SKILL.md files].
Never: publish, push, send, spend, install a skill, delete the person's data,
open secret files, or switch off a lock or check.
Reply in five lines or fewer: done or blocked, what verify printed last,
choices you wrote in DECISIONS.md, anything the next helper must know.
```

### Each ticket

1. Set `Status: doing`.
2. Add the checks for its "Done when" lines to the verify script. Run it and see them fail. A check that passes before the work exists is not testing the work. If one passes already because an earlier ticket covered it, break that part for a moment to see the check fail.
3. Build the simplest thing that makes them pass. If a test-first skill was OK'd, follow it. If it tells you to confirm something with the person, the plan they OK'd is the answer.
4. Run the whole verify script. Every earlier check must still pass.
5. Look at it yourself. For anything with screens, take a picture at phone and computer size and compare it with `docs/DESIGN.md`. For documents, turn every page into a picture and look at it: cut-off text, broken tables and empty pages do not show up in the text. For a video, look at one picture per second: `ffmpeg -i FILE -vf "fps=1,scale=270:-1,tile=5x3" -frames:v 1 sheet.png`, with enough tiles for its length.
6. Tick the boxes, set `Status: done`, and save to git with the ticket's name. One ticket, one save point, so any step can be undone.

Ideas that come up go in `docs/tickets/later.md`. Do not build them.

## Bugs

A fix makes the project do what the docs already say. It does not change how the rest behaves.

1. Make the bug happen again, as a check that fails.
2. Find the cause. Fix that, not the symptom.
3. The new check passes, and every older check passes **unchanged**. If you feel the need to edit an older check, you are changing behaviour, not fixing a bug. Undo it and find another way.
4. If the right fix really does need different behaviour, put it in `later.md` with your suggestion.
5. Save to git separately from other work.

## When stuck

Try three different ideas, not the same one three times. If the same error comes back a third time, you are stuck. Then go back to the last save point, set `Status: blocked: [what you tried and what you need]`, and take the next ticket that does not depend on it.

If something is missing that only the person has, such as a key, build against a small stand-in, say so clearly on the screen and in the ticket, and carry on.

## Fresh eyes

Start one new helper agent. Give it `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`, the ticket list, and how to open the result. Do not tell it how the build went. Ask it to:

- doubt it. Assume something is broken, and show the output or a picture as proof for each thing that works
- use it as the person described in PRODUCT.md would. For an app, include mistakes such as empty boxes, double clicks, very long text and going back. For documents, try to act on them: is anything missing, contradictory, or stated as fact without a source?
- find anything that breaks a "must always work" or "must never happen" line
- look for security problems, such as text that runs as code or secrets in the files
- report only real problems, each with the steps to see it, worst first. No style opinions.

Fix what is real, under the bug rules. If you cannot start a helper, do this review yourself and say so in the hand-over.

## The finish guard

A small script that Claude Code runs each time you try to finish. While a build is running, it sends you back if a ticket is still open or verify fails. When no build is running, it does nothing.

1. Copy `scripts/stop-check.sh` from this skill to `.slothering/stop-check.sh`.
2. Write the verify command, on one line, to `.slothering/verify-command`.
3. Create `.slothering/.gitignore` with three lines: `state`, `session` and `count`.
4. Merge this into `.claude/settings.json`:

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [{ "type": "command", "command": "sh \"$CLAUDE_PROJECT_DIR/.slothering/stop-check.sh\"", "timeout": 600 }] }
    ]
  }
}
```

5. Write `building` to `.slothering/state`. The guard is now on.
6. Test it: run `echo '{}' | sh .slothering/stop-check.sh`. It must say the build is not finished. Then delete `.slothering/session`.

If Claude Code does not let you change `.claude/settings.json`, do not look for a way around it. Give the person this line to paste, once, before they leave: `/goal every ticket in docs/tickets says done or blocked, and the last verify run printed no FAIL`.

It sets the state to `done` by itself once every ticket is `done` or `blocked` and verify passes. It gives up after sending you back 40 times, so a stuck build cannot use up the person's limit all night. The state then says `paused`, and `/slothering continue` starts it again.

If you truly cannot get verify to pass, write `blocked: [reason]` to `.slothering/state` and explain it at the top of the hand-over. Never do this to save time: the person is relying on it while they are away.
