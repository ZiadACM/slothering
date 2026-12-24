# The personal skill

Every project gets one skill that comes from the person, not from the internet: `.claude/skills/my-way/SKILL.md`. It holds how they like things done, so that every helper works to their taste and nobody has to ask twice.

## Where it comes from

Use only what you really know. In this order:

1. **A `my-way` they already have** in `~/.claude/skills/my-way/`. Start from it, and skip the taste question in the interview.
2. **What they said**, in the interview and in this conversation. Keep their own words where you can.
3. **What they changed in the plan.** Someone who swaps "bold" for "calm" has told you something.
4. **Things they made**, if they are in the project or they point you to them: how they write, the colours they keep using, how they name files. Do not go looking through the rest of their computer.

Do not guess from a name, a job or a country. If you know little, write a short skill. Three true lines beat thirty invented ones.

Leave out passwords, addresses, health, money and anything about other people. Others can read this file if the project is shared.

## The file

```markdown
---
name: my-way
description: How [name, or "the owner"] likes things done here, including look, wording, tools and what to avoid. Use whenever making or changing anything they or their users will see, and when choosing between two good options.
---

# My way

## Always
- [a preference, and where it came from: "said so", "changed it in the plan", "seen in old-flyer.docx"]

## Never
- [the things they cannot stand]

## Words and tone
[How they talk, with one real line of theirs as an example.]

## Look
[Colours, fonts and styles they like, by name.]

## Tools they use
[What they already own or know, so that the result fits their life.]

## When two choices are equal
[What usually wins for them, such as "simple beats clever" or "free beats fast".]
```

Drop empty sections. Do not put a colon followed by a space in the description, because that breaks the file and Claude Code then cannot read it.

## Using it

- It wins over the taste of any downloaded skill. If a design skill says one thing and `my-way` says another, follow `my-way`.
- It never wins over safety rules, the locks, or a fact.
- **Turn what can be measured into a check.** "No exclamation marks" and "always British spelling" belong in the verify script, so that they hold while nobody is watching.
- When the person corrects your taste later, fix the work and add one line here.
- At the hand-over, offer once: "Want me to use this in all your projects?" If they say yes, copy it to `~/.claude/skills/my-way/`, without anything that only fits this project.
