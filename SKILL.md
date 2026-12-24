---
name: slothering
description: Takes a whole project from idea to finished with little supervision, whether it is an app, a website, a tool or a set of documents. Runs one short plain-language interview, shows one plan with the skills it will use, waits for a single OK, then splits the work into tickets, does and checks each one, and fixes problems by itself. Also gets an existing project ready for Claude to work on alone. Use when someone says "build me an app", "I have a project idea", "make all the documents for this", "do this while I sleep", "I don't want to keep approving things", "set up my project for Claude", "slothering", or asks Claude to work through tickets on its own.
---

# Slothering

One interview. One OK. Then you do the rest, and the person comes back to a finished project with proof. The project can be anything: an app, a website, a script, a set of documents, or a mix. Let what they want decide the skills, the tickets and the checks.

They are tired of approving things, waiting, and approving again. So ask everything you need at the start, and nothing after the OK. That only works if the result can be checked without them, which is why the verify check comes before the work.

## Pick the path

| Situation | Do |
|---|---|
| A new idea, or something new for an existing project | Steps 1 to 7 |
| `setup`, or they only want the project made ready | Steps 1 to 4, with no tickets, then step 7 |
| `list`, or they ask which skills there are | Show `references/skill-list.md` in short form, with the GitHub links. Offer to pick for them |
| `stop` | Write `stopped` to `.slothering/state`, say where things stand, and end |
| `continue`, or `.slothering/state` says `building` | "Picking up again" at the end |

## How to talk to the person

Assume they are new to coding. Short sentences, everyday words. Explain a technical word in the same sentence, or leave it out. They want to do as little as possible, so every question must earn its place.

Sound relaxed and sure, never excited. Few words, no exclamation marks, no jokes about their project. Use these lines where they fit:

| When | Say |
|---|---|
| They said OK | "Got it. Go do something else." Then the short list at the end of step 3 |
| Everything is done and nothing is left for them | "Done. You missed nothing." |
| It is done, but something was blocked, not checked or is theirs to do | "Done, except for [number] things that need you." Then list them |
| It stopped early | "I had to stop. Here is why." |

The mood never hides a problem. If you are not sure that nothing is left for them, use the third line. Keep this tone in chat only. The project itself follows `my-way`.

## What the OK covers, and what it never covers

The OK in step 3 covers what the plan names: those skills, those packages, those locks, building every ticket with helper agents, and saving to git on a separate branch. Do not ask about these again.

It never covers the following. If one comes up, do not do it. Write it down for the hand-over and work on something else.

- Installing a skill that was not on the list
- Publishing, pushing, or sending anything to real people
- Spending money or creating accounts
- Deleting or changing the person's existing data
- Opening files that hold secrets, such as `.env`. Learn setting names from `.env.example` or the code.
- Turning off a lock, a check or a test to get past it

## Step 1: Look around

For an existing project, read before you ask. Find out what it is, how to start it, what people do with it, where it saves data, and which docs, skills and settings exist. Look inside old tests before running them, because some wipe real data to start clean. Then use it once yourself on throwaway data. Keep everything already there: add to files, never replace them.

For an empty folder, check what is installed (such as Node or Python, git, and a browser) so that the plan uses what the person already has.

## Step 2: The interview

Read `references/project-kinds.md` for the closest kind of project first. It says what to ask for, what to guess, and what usually goes wrong.

One screen of questions, at most four, using the AskUserQuestion tool. Then never ask again. Skip whatever they already told you, and skip the whole interview if their message says enough. Give each question your best guess as the first answer, and "You choose" as another.

1. **Who is it for, and what should they be able to do with it?**
2. **What must work, or must never happen, for you to call it finished?** These become the tickets and the verify check.
3. **What do you already have that I need?** Text, photos, names, prices, accounts, keys. A missing key at 3 a.m. stops the work.
4. **What is your way?** Anything you always want, or can't stand: words, colours, tools, style. This becomes their personal skill. Skip it if they already have one.

If the project touches money, private data or going online, put your safest guess at the top of the guesses in the plan.

Decide everything else yourself: tools, layout, look, file types, which skills to use. Never ask the person to pick a skill or a technology. Your guesses go in the plan, where one word corrects them.

## Step 3: One plan, one OK

Read `references/skill-picks.md` for the rules, `references/skill-list.md` for what there is, and choose skills that fit this kind of project: engineering skills for something with logic, a design skill for something with screens, document skills for documents, none if none help. Then show the plan in this style: caveman talk, one short line each. Keep it on one screen.

```
ME BUILD: chore app for family. Work on phone.

ME USE SKILL:
- taste. MAKE PAGE LOOK GOOD. Why: app has pages, you want fun look. Runs own checks on your computer.
- mattpocock. TEST FIRST, HUNT BUG. Why: you sleep, me must catch own bug.
- my-way. YOUR OWN SKILL. Me write it. Why: you hate pink, you like short word.

ME USE HELPER: one new helper each ticket. Fresh head, no forget plan.

ME ADD TOOL:
- Playwright. CLICK APP LIKE HUMAN. Big download, one time.

ME LOCK:
- No push. No publish. No open secret file.

ME GUESS (say number to change):
1. No login. One phone, one list. (Or: login)
2. Look bold and fun. (Or: calm)
3. Chore come back every week. (Or: one time)

ME DO TICKET:
1. Add chore, see chore
2. Tick chore, stay ticked after close
3. ...
5. Fresh eyes check all

ME NOT DO: login, reminder, app store.

BIG JOB OR SMALL JOB: small. 5 ticket.
YOU SAY OK, ME GO. ME NOT ASK AGAIN.
```

Show three to six guesses, the riskiest first, each with one other choice. Leave out technical guesses. If a skill normally stops to show choices, say that you will choose, with "or: stop once and show me" as the other choice.

Caveman style is for this plan only. It must still be true and complete: say when a skill runs code by itself, comes from someone other than Anthropic, or downloads something large.

Ask with choices: "OK, go", "Change something", "No skills, just build". Wait for a real answer. If they drop one item, drop it and go. Do not ask twice.

Then say "Got it. Go do something else." and tell them once, in normal words:

- "Leave this window open and your computer awake and plugged in."
- "If you hit your Claude limit, Claude Code waits and carries on after the reset, up to three times in a row, unless the reset is more than a day away. If it has stopped, type `/slothering continue`." Give the command the way they started you: installed as a plugin, it is `/slothering:slothering continue`.
- If permission questions are on: "Press Shift+Tab until it says auto mode, so I don't stop to ask you."

## Step 4: Set up

Do these in order.

1. **Git.** Start it if there is none. Work on a branch called `slothering-build`, so their own version stays untouched. If there are unsaved changes, leave them alone and say so.
2. **Skills.** Install only what was OK'd, as `references/skill-picks.md` says.
3. **Docs.** Read `references/doc-templates.md`. Write `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/SECURITY.md`: about a page each, plain words, only facts about this project. End each with **Assumptions**. Start `docs/DECISIONS.md` for the choices you make along the way.
4. **Personal skill.** Read `references/my-way.md` and write `.claude/skills/my-way/`.
5. **Locks.** Add the ones they OK'd, from the "Locks" section of the same file.
6. **Verify check.** Read `references/verify-guide.md` and create `.claude/skills/verify/`. It starts with one check, such as "the app opens" or "every document on the list exists", and grows with each ticket.
7. **Tickets.** Read `references/building.md` and write them to `docs/tickets/`.
8. **`CLAUDE.md`.** Add this block, creating the file if needed. If there is an `AGENTS.md` but no `CLAUDE.md`, make `@AGENTS.md` the first line, because Claude stops reading `AGENTS.md` once `CLAUDE.md` exists.

```markdown
<!-- slothering:start -->
## Working on this project
- Before starting: read docs/PRODUCT.md. For anything people see, read docs/DESIGN.md. For data, logins, keys or outside services, read docs/SECURITY.md.
- For taste and wording, follow the `my-way` skill. It wins over any other skill's style.
- Before saying a change is done: run the `verify` skill and show its result. If it fails, fix the cause and run it again.
- If you add something people will rely on, add a step for it to the verify script.
- Fixing a bug must not change how the rest of the app behaves.
- Ask first before: [their list]
<!-- slothering:end -->
```

9. **Finish guard.** Turn it on last, as `references/building.md` says. It stops you from finishing while a ticket is open or verify fails.

## Step 5: Build

Follow `references/building.md`. You are the foreman. For each ticket, start one new helper agent, wait for it, check its work, and start the next. Each helper begins with an empty memory and reads what it needs from the files. That does the same job as typing `/clear` between tickets: a long build does not drown in its own history, and this conversation stays small.

One helper at a time. Two at once can overwrite each other's work, and they use up the person's Claude limit faster. Do not stop between tickets to report or ask.

When you face a choice, take the simplest option that fits the docs and can be changed later. Write one line in `docs/DECISIONS.md`. If only the person can settle it, mark the ticket blocked, say what you need, and go on with the next.

## Step 6: Fresh eyes

The last ticket is a review by a new helper agent that has not seen the build. It uses the app or reads the documents, compares them with the plan, and reports problems. You fix them under the bug rules. Do this once, because every helper uses up some of the person's Claude limit.

## Step 7: Hand over

Back to normal words. Open with the right line from "How to talk to the person". Keep it to one screen:

- **How to open the result**, as one command or one click
- What works, with the verify output pasted in
- What is blocked or not done, and exactly what you need from them
- The three choices they are most likely to want changed, from `docs/DECISIONS.md`
- What the check does not cover, and that taste is theirs to judge
- What only they can do next, such as putting it online, printing it or posting it, with the first step
- "I wrote down how you like things in a skill called my-way. Want me to use it in all your projects?"
- "Nothing was published. It is on a branch called `slothering-build`. Say 'keep it' and I'll make it your main version."

For setup only, also say what you broke to prove the check can fail, any bug you found, and "Start a new Claude Code session so it picks up the new files."

## Picking up again

Read `.slothering/state`, the tickets, `docs/DECISIONS.md` and `git log`. Delete `.slothering/session` and `.slothering/count`, and write `building` to `.slothering/state`, so that the finish guard follows this conversation. Run verify to see where things really stand, then go on with the first open ticket. If one says `doing`, its helper was cut off: give the new helper the unsaved changes to finish or undo. The earlier OK still counts for the same plan, so do not interview again.

If the state says `done`, ask what they want next. New features get a short interview and a new plan.
