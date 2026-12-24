# Skill picks

How to choose from `skill-list.md`, which has every skill with its GitHub link. This page covers only the ones Slothering may pick by itself.

Pick as few as possible: usually two to four, plus `my-way`. A long list here does not mean a long list in the plan. Each one adds reading, and so uses up the person's Claude limit. **Never more than one design skill**, because they give clashing advice.

## Design (pick one, only if the app has screens)

| Add-on | Pick when | Say in the plan |
|---|---|---|
| `taste` by Leonxlnx | A new website, landing page, portfolio or dashboard | MAKE PAGE LOOK GOOD. Not from Anthropic. Runs its own page check on your computer. |
| `impeccable` by Paul Bakaus | The app already has screens that need to look better | MAKE OLD PAGE BETTER. Not from Anthropic. Downloads a ready-made program and checks pages after every edit. |
| `frontend-design` by Anthropic | They want the simplest choice, or nothing from outside Anthropic | MAKE PAGE LOOK GOOD. Only written advice. Runs nothing. |

`impeccable` stops to ask questions when it designs something new, so do not use it for a new app that must be built alone. For existing screens, use its `audit`, `polish` and `harden` commands.

## Building

| Add-on | Pick when | Say in the plan |
|---|---|---|
| `mattpocock-skills` by Matt Pocock | Any build with real logic: money, dates, rules, several users | TEST FIRST, HUNT BUG. Not from Anthropic. Written advice, runs nothing by itself. |
| `pstack` by Lauren Tan (poteto) | A big or tricky app: about ten tickets or more, or old code that is hard to follow. Instead of `mattpocock-skills` and `ponytail`, not with them | GO DEEP, PROVE IT WORK. Not from Anthropic. Written advice, runs nothing by itself. |
| `ponytail` by Dietrich Gebert | Any app or script | WRITE SMALL CODE. Not from Anthropic. Switches itself on in every chat in this project. |
| `security-audit` by Cloudflare | Logins, payments or personal information | LOOK FOR HOLE AT END. Not from Anthropic. Written advice and small checkers. |
| Addy Osmani's `agent-skills` | A website the public will use | MAKE FAST, MAKE EASY FOR ALL. Not from Anthropic. Only written advice. |
| `security-guidance` by Anthropic | They want safety checks during the build too | WATCH FOR HOLE. Checks code in the background after edits. Needs Python, big download (about 450 MB), uses more of your limit. |

From `mattpocock-skills`, use `tdd` and `diagnosing-bugs`. Its ticket commands (`to-spec`, `to-tickets`, `implement`) can only be typed by a person and stop to ask questions, so Slothering writes and runs the tickets itself in a similar style.

- `ponytail` and `mattpocock-skills` work together: one keeps the code small, the other keeps it tested. If they clash, the ticket's checks win. Use its normal level, never `ultra`, which argues with the person's idea.
- `pstack` was made for Cursor, so read its `docs/harness/claude-code.md` first. It explains how to use it here, which includes reading each `SKILL.md` directly. Use only `tdd`, `blast-radius`, `principle-fix-root-causes`, `principle-prove-it-works` and `principle-laziness-protocol`. Do not run `poteto-mode`, `arena`, `swarm` or `interrogate` during a build: they plan the work a second time or start many helpers, which eats the limit. Skip `setup-pstack`, because it asks questions and writes a rule for all the person's projects. Its verification skill is not needed either, because Slothering makes its own.
- `security-audit`: ask for a focused review in the fresh eyes ticket. Never start its full audit in a small project, because that starts dozens of agents.
- `agent-skills` has 26 skills. Use only `accessibility-engineering` and `performance-optimization`. The others repeat what Slothering does, and some interview the person again.

Claude Code already includes `/code-review`, so do not add another reviewer.

## Special kinds of project

| Add-on | Pick when | Say in the plan |
|---|---|---|
| `supabase` by Supabase | People need logins, or several people share the same data | LOGIN AND SHARED DATA. From the makers. You must make a free account first. |
| `expo` by Expo | They want a real iPhone or Android app, not a website | MAKE PHONE APP. From the makers. App stores need your own paid account. |
| `game-starter` | They want a game | MAKE GAME, PLAY GAME, FIX GAME. Not from Anthropic. |
| `logo-design` by kaankiziltug | They need a logo or a whole brand look | DRAW LOGO, TEST SMALL. Not from Anthropic. Runs its own small Python programs, no internet needed. |
| `remotion` by Remotion | They want a video or an animation | MAKE VIDEO FROM CODE. From the makers. Free for up to three people, bigger companies pay. |
| `marketing-skills` by Corey Haines | The project has to sell something | WRITE WORDS THAT SELL. Not from Anthropic. |
| `emil` by Emil Kowalski | An app where movement and touch matter | MAKE MOVE SMOOTH. Not from Anthropic. Only written advice. |
| `gsap-skills` by GreenSock | A showy site with scroll effects | MAKE PAGE DANCE. From the makers. Only written advice. |
| `diagram-design` by Cathryn Lavery | The result needs diagrams or charts | DRAW CLEAR PICTURE. Not from Anthropic. |
| `frontend-slides` by Zara Zhang | Slides to show in a browser. For a PowerPoint file, use `document-skills` | MAKE SLIDE THAT MOVE. Not from Anthropic. |
| `ffmpeg-skill` by kajisho5 | They have footage to edit | CUT VIDEO. Not from Anthropic. Needs FFmpeg and Python. |
| Scientific skills by K-Dense | Data analysis or research | KNOW SCIENCE TOOL. Not from Anthropic. Copy only the ones needed. |
| `humanizer` by blader | People will read a lot of text | MAKE WORDS SOUND HUMAN. Not from Anthropic. Only written advice. |

- `supabase` needs an account, and `expo` needs one to reach an app store. Ask in the interview. Without one, build with a stand-in and leave the last step for the hand-over.
- `game-starter`: tell it "Quick Play" effort. The higher levels replay and rebuild many times and eat the limit.
- `remotion`: it likes to open a preview for the person. Skip that when building alone, and look at still pictures instead. It makes the finished video only when clearly asked, so the plan must say `ME MAKE FINISHED MP4`.
- `logo-design`: it shows three ideas and waits, even when nobody can answer, unless the person said not to check in. Put `Me pick logo myself, and keep the other two` in the guesses, with "or: stop once and show me three". Its library holds real companies' logos. They are for study only: never copy one, and never put one in the project.
- `marketing-skills` has about 50 skills. Read only the one that fits, usually `copywriting`. Do not follow its links to paid services or run their installers.
- `emil` can join the one design skill, because it is about movement, not style. `gsap-skills` too, but not both.
- `diagram-design` and `frontend-slides` stop to ask about style. The person's `my-way` skill and `docs/DESIGN.md` are the answer. `frontend-slides` also offers to put the slides online. Leave that for the hand-over.
- Scientific skills are for analysis. They were not read one by one, so read each one you copy, and what it runs, before using it. Never use them to give someone medical advice.
- `expo` and `supabase` offer to send feedback to their makers. Never do that.
- For titles and visual effects, EffectCraft on the tools list is an alternative to `remotion`. Use one of them.

## Documents

| Add-on | Pick when | Say in the plan |
|---|---|---|
| `document-skills` by Anthropic | The result includes Word, PDF, PowerPoint or Excel files | MAKE REAL WORD, PDF, SLIDE, SHEET. Runs small programs to make and check files. |

For plain text or Markdown documents, no add-on is needed.

## Installing after the OK

| Add-on | Commands |
|---|---|
| `taste` | `claude plugin marketplace add Leonxlnx/taste-skill` then `claude plugin install taste-skill@taste-skill --scope project` |
| `impeccable` | `claude plugin marketplace add pbakaus/impeccable` then `claude plugin install impeccable@impeccable --scope project` |
| `document-skills` | `claude plugin marketplace add anthropics/skills` then `claude plugin install document-skills@anthropic-agent-skills --scope project` |
| `supabase` | `claude plugin marketplace add supabase/agent-skills` then `claude plugin install supabase@supabase-agent-skills --scope project` |
| `expo` | `claude plugin marketplace add expo/skills` then `claude plugin install expo@expo-plugins --scope project` |
| `game-starter` | `claude plugin marketplace add gamedev-skills/awesome-gamedev-agent-skills` then `claude plugin install game-starter@awesome-gamedev-agent-skills --scope project` |
| `marketing-skills` | `claude plugin marketplace add coreyhaines31/marketingskills` then `claude plugin install marketing-skills@marketingskills --scope project` |
| `humanizer` | `claude plugin marketplace add blader/humanizer` then `claude plugin install humanizer@humanizer --scope project` |
| `ponytail` | `claude plugin marketplace add DietrichGebert/ponytail` then `claude plugin install ponytail@ponytail --scope project` |
| `pstack` | `claude plugin marketplace add cursor/plugins` then `claude plugin install pstack@cursor-plugins --scope project` |
| `agent-skills` | `claude plugin marketplace add addyosmani/agent-skills` then `claude plugin install agent-skills@addy-agent-skills --scope project` |
| `emil` | `claude plugin marketplace add emilkowalski/skills` then `claude plugin install emil@emilkowalski --scope project` |
| `gsap-skills` | `claude plugin marketplace add greensock/gsap-skills` then `claude plugin install gsap-skills@gsap-skills --scope project` |
| `diagram-design` | `claude plugin marketplace add cathrynlavery/diagram-design` then `claude plugin install diagram-design@diagram-design --scope project` |
| `frontend-slides` | `claude plugin marketplace add zarazhangrui/frontend-slides` then `claude plugin install frontend-slides@frontend-slides --scope project` |
| `ffmpeg-skill` | `claude plugin marketplace add kajisho5/ffmpeg-skill` then `claude plugin install ffmpeg-skill@ffmpeg-skill --scope project` |
| `security-audit` | Clone `https://github.com/cloudflare/security-audit-skill` into a temporary folder, then copy `skills/security-audit` into `.claude/skills/` |
| Scientific skills | Clone `https://github.com/K-Dense-AI/scientific-agent-skills` into a temporary folder, then copy only the folders you need from `skills/` into `.claude/skills/` |
| `logo-design` | `claude plugin marketplace add kaankiziltug/logo-design-skill` then `claude plugin install logo-design@logo-design-skill --scope project` |
| `remotion` | It has no catalog. `git clone --depth 1 https://github.com/remotion-dev/skills` into a temporary folder, then copy `skills/remotion-best-practices` into `.claude/skills/` |
| the others | `claude plugin install NAME@claude-plugins-official --scope project` |

If it says the official catalog is missing, run `claude plugin marketplace add anthropics/claude-plugins-official` once.

1. Check `claude plugin list` first, and skip what is already there.
2. Read what the command prints. If it lists something that the plan did not mention, do not go on with that add-on. Remove it and note it for the hand-over.
3. **A new add-on is not active in the conversation that installed it.** Do not stop to ask for a restart. Run `claude plugin list --json` to find its folder, read the `SKILL.md` you need inside it, and follow that directly. Wherever it says `${CLAUDE_SKILL_DIR}`, use that skill's folder.
4. If an install fails, carry on without it and say so at the end. Do not look for it elsewhere.

To remove one: `claude plugin uninstall NAME@CATALOG --scope project`.

If the person asks for a skill that is not listed, say in the plan that it has not been checked. Their OK then covers it.
