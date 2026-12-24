# Building the verify check

Contents: The two files · The script · Known bugs · Prove it can fail · By kind of project · Nothing to run yet

## The two files

**The script** does the testing. Put it at `.claude/skills/verify/scripts/verify.<ext>`, written in the language the project already uses, so there is nothing new to install. Prefer the language's built-in tools.

**`SKILL.md`** tells Claude when and how to use it. Fill in this template:

```markdown
---
name: verify
description: Runs [project] for real and checks that [the main things] still work. Use after any change, before saying work is done, and before committing.
allowed-tools: Bash([the exact command])
---

# Verify [project]

1. Run `[the exact command]`. It takes about [N] seconds.
2. If a line says FAIL, read the reason, fix the project, and run it again. Change the check itself only when the project is meant to behave differently now, and say so.
3. Try the thing you just changed yourself, the way a person would. The script covers the main paths and may not reach your change.
4. Report the script's output and what you saw in step 3. If something could not be checked, say that. Do not call it a pass.

## Needs
[What must be installed first, and the command for it]

## What it checks
[One line per check]

## What it does not check
[Be honest. This tells the person where to look themselves.]
```

`allowed-tools` lets the check run without a permission question each time. List only that one command, never all of `Bash`, because this grant applies to anyone who opens the project.

## The script

- Print one line per check: `PASS  adds an item and still shows it after a restart`. Name it as something a person cares about.
- On failure, print what was expected and what happened instead.
- Exit with 0 only if everything passed, and 1 otherwise.
- "Could not run" is a failure, not a pass. This includes a missing program or a check that was skipped.
- Use a new temporary folder for data, so it never touches the real data. Look for a setting that changes where the project saves. If there is none, run the check on a temporary copy of the project, and make sure that the copy does not still save to the real place.
- Use a free port (the numbered "door" a web program listens on), so the check works while the real app is open. If the port is fixed in the code, change it from outside with a start-up option. In Node, `--require` can load a small file that swaps the port. If that is not possible, stop with a clear message when the port is taken. Never test whatever happens to be running there.
- Make sure it tests this folder's code, not another copy installed on the computer.
- Turn off settings that would point it at a real database or a real service.
- Wait for things to be ready by checking again and again with a time limit, not with a fixed pause.
- Clean up even when a check fails or crashes. Stop only the programs the script started.
- Give each check exact expected values worked out by hand, not copied from the program's own output. Copied output only proves that nothing changed, not that it is right.
- When one check tries several wrong inputs, start clean before each one. Otherwise the message left over from the first makes the rest look right.
- Keep it under a minute if you can. A slow check gets skipped.
- Make it runnable from any folder by working out the project's location from the script's own path.

## Known bugs

A bug that was there before Slothering, and that the owner chose to leave, goes in its own list in the script:

- While the bug is there, print `KNOWN BUG  [what should work]` and do not count it as a failure.
- Once it works, print `FAIL` with "This bug looks fixed. Move this check to the normal list." That way the list cannot go stale.

Only the owner can put something on this list. Something that used to work and now does not is always a plain FAIL.

## Prove it can fail

1. Copy the whole project to a temporary folder, including what it has installed (`cp -a` keeps links working).
2. Run the check on the untouched copy. It must pass. If it does not, the copy itself is broken, and any failure you see later means nothing.
3. Break one thing in the copy, such as not saving, saving the wrong value, or changing every item instead of one. Confirm that the file really changed.
4. Run the check. A FAIL line must name the thing you broke. If everything fails, or it fails for another reason, look closer.
5. Repeat with a fresh copy for each "must always work" answer, and once with the program unable to start.

If a break is not caught, improve the check and try that break again.

## By kind of project

| Kind | "Used like a person would" means |
|---|---|
| Website or web app | Open it in a real browser: click, type, reload, and read what is on the screen. Fail on page errors. |
| Service with no screens | Start it, send real requests, check the replies, restart it, check the data is still there. Send bad input too. |
| Command-line tool | Run the real command on small sample files. Check the output, the exit code, and a wrong input. |
| Library | In a temporary folder, install it as a user would and call it from a tiny program. |
| Data or report script | Run it on a tiny input whose right answer you worked out by hand. Compare the totals. |
| Phone or desktop app | Start it in a simulator or a test driver. If this computer cannot, test the logic below the screens and list the screens as not checked. |
| Documents | Open the finished files, not the drafts. Check that every file on the list exists and opens, that each required section and fact is there, that names, dates and numbers match the fact sheet in every file, that totals add up, that links work, and that no `TODO`, `[name]` or sample text is left. |
| Video | Open the finished file, not the project. See "Video" below. |
| Print and brand files | Open every finished file. See "Print and brand files" below. |
| Outside services (payments, email, AI) | Use the service's test mode or a small local stand-in. Never the real account. |

**Judgement.** A script cannot tell whether writing is clear or persuasive. Leave that to the fresh eyes review, and list it under "What it does not check".

**Video.** `ffprobe` and `ffmpeg` can measure the finished file:

- length, width, height and format are what the plan says: `ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,pix_fmt:format=duration -of json FILE`
- the whole file plays: `ffmpeg -v error -i FILE -f null -` prints nothing
- no empty stretch: `ffmpeg -i FILE -vf blackdetect=d=0.5 -an -f null -` prints no `black_start`, except where the shot list has black
- nothing is stuck: `ffmpeg -i FILE -vf freezedetect=n=-60dB:d=2 -an -f null -` prints no `freeze_start`, except on a planned still such as the last logo
- if there should be sound, `ffmpeg -i FILE -af volumedetect -vn -f null -` shows a `max_volume` well above silence and below 0 dB
- the words in the video's source match the shot list exactly

Whether it is exciting is for the fresh eyes review and the person.

**Print and brand files.**

- every file on the list exists, opens, and has the right size. For print, that includes 3 mm extra on each side unless the printer says otherwise
- logo files are real shapes (SVG) with no text that needs a font, and there is a black, a white and a small version
- only the chosen colours are used, and text stands out from its background (4.5 to 1, or 3 to 1 for large text)
- every name and price on the menu matches the fact sheet
- the logo can still be recognised at 16 pixels. A script cannot judge this, so look at the picture

**Facts.** This goes for websites, videos and menus as much as for documents. If the work needs a fact that nobody gave you, look it up and note the source, or leave it out of the finished document. Mark it `NEEDED` on the fact sheet, have verify print `NEEDS YOU  [fact]`, and list it in the hand-over. Never invent a name, price, quote or number to fill a hole.

**Browsers.** Web projects need a program that drives a browser. Look for one that is already there: Playwright or similar in the project, or an installed Chrome. If there is none, add Playwright as a development package, but only if the plan they OK'd named it. If it was not in the plan or they said no, check the site with plain requests and list "what the screen looks like and does" as not checked.

## Nothing to run yet

For a new project, the check starts small and grows with it:

1. Before any other work, write the script with one check, such as "the app opens" or "every document on the list exists". Run it. It must fail, because there is nothing there.
2. The first ticket makes it pass.
3. Every ticket after that adds its own checks before the work is done.
4. At the end, do "Prove it can fail" once for the whole script.

If the person wants setup only and there is nothing to run, leave the script failing with `FAIL  nothing to check yet` and exit code 1. Do not pretend it passes.
