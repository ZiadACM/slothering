<p align="center">
  <img src="assets/sloth.svg" width="280" alt="A sloth in sunglasses on a couch, holding a phone with a green tick">
</p>

<h1 align="center">Slothering</h1>

<p align="center"><b>Say OK once. Go slothering.</b></p>

**You say what you want. You answer a few questions. You say OK once. Claude does the rest.**

Slothering is a skill for [Claude Code](https://code.claude.com/docs/en/overview). It works for websites, apps, small tools, videos, brand designs and sets of documents. It is made for beginners, so you never have to pick a skill or a technology.

> **Early version.** Its parts have been tested, but nobody has watched it finish a whole project alone yet. Start with something small. [See what was and wasn't tested](docs/proof.md).

## Install

**Copy this, paste it into Claude Code, and let it do the rest:**

```text
Install this skill for me: https://github.com/ZiadACM/slothering
```

Claude may ask you to allow one `git` command, which downloads the skill. It tells you when it's ready.

<details>
<summary>I'd rather do it myself</summary>

You need [Claude Code](https://code.claude.com/docs/en/overview) and git. Paste this line into your terminal, then start a new Claude Code session:

```bash
git clone https://github.com/ZiadACM/slothering ~/.claude/skills/slothering
```

To get the newest version later:

```bash
git -C ~/.claude/skills/slothering pull
```

**As a plugin.** In Claude Code in a terminal (version 2.1.337 or later), type `/plugin install ZiadACM/slothering`.

**For Claude Code on the web.** Open [your plugins on claude.ai](https://claude.ai/customize/plugins), add `ZiadACM/slothering` as a marketplace, turn on Slothering, and start a new session.

Both of these put the plugin's name in front, so you type `/slothering:slothering` instead of `/slothering`. Pick one way to install, not two.

</details>

<details>
<summary>Notes for Claude, when someone asks you to install this</summary>

1. If `~/.claude/skills/slothering` already exists, run `git -C ~/.claude/skills/slothering pull`. Otherwise run `git clone https://github.com/ZiadACM/slothering ~/.claude/skills/slothering`. Nothing else needs installing.
2. Check that `~/.claude/skills/slothering/SKILL.md` is there.
3. Tell the person it's ready: open Claude Code in an empty folder and type `/slothering` and their idea. If `/slothering` doesn't show up, they need to start a new session.
4. If they already told you what they want to build, don't make them restart. Read that `SKILL.md` and follow it now, in the folder they want to use.

In a cloud session, `~/.claude` disappears when the session ends. Say so, and point them to "For Claude Code on the web" above.

</details>

## Use

Make an empty folder, open Claude Code in it, and type:

```text
/slothering something to track which plants I watered
```

| Type this | To do this |
|---|---|
| `/slothering` and your idea | Start a new project |
| `/slothering setup` | Get a project you already have ready for Claude |
| `/slothering continue` | Carry on after a stop |
| `/slothering stop` | Stop a build |
| `/slothering list` | See the skills and tools it can pick from |

## What happens

1. **It asks** up to four questions.
2. **It shows one short plan:** what it will build, which skills it will add and why, and what it guessed.
3. **You say OK.** That is the only yes it needs.
4. **It works alone.** It splits the job into tickets, does them one at a time, checks each one and fixes what breaks.
5. **It hands over** the result, the proof that it works, and a short list of things only you can do.

Leave the window open and the computer awake while it works.

## What it is told never to do

- Install a skill that you didn't OK
- Publish, send or pay for anything
- Delete your data
- Make up reviews, jobs, prices or other facts about real people and businesses

## Good to know

- **It uses your Claude limit.** A bigger project uses more of it.
- **Most skills it can add are made by other people.** The plan tells you which ones. The main instructions of each one were read, but not every file.
- **It adds files to your project:** three short docs, a check that tests the work, a skill with your own preferences, and a few safety locks.

## What's in this repository

| File or folder | What it holds |
|---|---|
| [`SKILL.md`](SKILL.md) | Slothering itself: the steps Claude follows |
| [`references`](references) | The details for each step |
| [Skill list](references/skill-list.md) | The skills and tools it can pick from, with GitHub links |
| [`scripts`](scripts) | The small script that stops Claude finishing early |
| [`examples`](examples) | What it made for four test projects |
| [`docs`](docs) | What was tested, and what wasn't |

## License

[MIT](LICENSE). You can use, change and share Slothering for free, as long as you keep the license notice. The font inside the cost-splitter example has [its own license](examples/cost-splitter-app/OFL.txt). The skills Slothering can add belong to their makers and have their own licenses.
