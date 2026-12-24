# Slothering: what was tested

Slothering was called Loadout when these tests were run.

24 December 2026. I followed Slothering's steps on two public projects that I did not write.

## Read this first

- **I ran it myself, and I also played the owner.** Slothering has not yet been used by a real beginner, or by a fresh Claude that did not write it. Claude Code is not signed in on the machine I used.
- **The first run used the first draft.** Both runs led to fixes. I repeated every deliberate break after the last change to the checks, but I did not redo both interviews from the start.

## Results

| | To-do web app | csv-diff |
|---|---|---|
| What it is | A page in the browser, with saved data | A typed command, with no screens |
| Language | JavaScript | Python |
| Source | [docker/getting-started-app](https://github.com/docker/getting-started-app) | [simonw/csv-diff](https://github.com/simonw/csv-diff) |
| How the check uses it | Clicks and types in a real browser, then restarts the app | Runs the real command on small files with known answers |
| Checks | 8 pass | 8 pass, plus 2 known bugs listed |
| Time | About 3 seconds | About 2 seconds |
| Deliberate breaks caught | 7 of 7 | 5 of 5 |
| Untouched copy passes | Yes | Yes |

## What I broke, and what caught it

**To-do web app**

| Break | Caught by |
|---|---|
| New items are not saved | "the list and the ticks survive a restart", and 3 more |
| Ticks are not saved | "ticking an item marks only that one as done", and 2 more |
| Deleting one item deletes all of them | "the list and the ticks survive a restart", and 1 more |
| Ticking one item ticks them all | "the list and the ticks survive a restart", and 1 more |
| The Add button does nothing | "adding items shows them, in order", and 5 more |
| Code typed as an item runs | "code typed as an item is shown as plain text" |
| The app cannot start | "could not run the check" |

**csv-diff**

| Break | Caught by |
|---|---|
| Removed rows are ignored | "finds changed, added and removed rows", and 3 more |
| Old and new values are swapped | "finds changed, added and removed rows", and 3 more |
| Only commas are understood | "reads tab, semicolon and JSON files" |
| Missing columns are not reported | "reports added and removed columns" |
| The tool cannot start | 7 checks |

I also fixed one of the known bugs in a copy. The check noticed and asked to move it to the normal list, as intended.

## Real problems Slothering found

- **To-do app:** its old tests delete the real list if you run them with normal settings. There is also no login, and the server accepts blank items.
- **csv-diff:** if two rows share an id, one is dropped without a warning, so a real change can be missed. A file with headings but no rows crashes it.

These are written in each project's `docs/SECURITY.md`. The projects' own code was not changed.

## The interview answers I gave

| Question | To-do web app | csv-diff |
|---|---|---|
| Who is it for? | One household, on a home computer | People who get an updated list regularly |
| What must always work? | Add, tick, delete, still there after a restart | Finds every change, quiet when files match, data output, common file types |
| What would be a disaster? | Losing the list | Missing a real change |
| Look and sound? | Keep it calm and simple | Plain and exact |
| Always ask first? | Publishing, spending, deleting data, new packages, changing storage | Publishing, new packages, changing the output other programs read |
| Safety locks? | Yes | Yes |
| Known bugs? | Not asked | Leave for later |
| Add-ons? | frontend-design: no thanks | claude-md-management: yes |

For the to-do app I also said yes to adding Playwright, the tool that clicks through the page.

The add-on I said yes to was installed and shows up in csv-diff's settings. The one I declined was not. I tested the removal command in a copy.

## What the two runs changed in Slothering

- Look inside old tests before running them, because they can delete real data.
- Handle apps that always use the same port, so the check works while the real app is open.
- Test the untouched copy first. One of my first copies was faulty, and everything "failed" for the wrong reason.
- Make sure the check tests this folder's code, not another installed copy.
- List known bugs openly, instead of failing forever or hiding them.

## Not tested

- Whether Claude runs the check by itself in a normal session. That is the "written rule" you chose, and it is not a guarantee.
- Whether the safety locks block what they should in a live session. I only confirmed that the settings file is valid.
- An empty project, a phone app, Windows, and running Slothering a second time on the same project.
- `security-guidance`, one of the four add-ons on the list. I read its instructions and the list of what it runs, but not all of its roughly 20,000 lines of code.
