# Doc templates

Replace everything in square brackets. Drop sections that do not apply. If a doc already exists, keep its content and add only what is missing.

## docs/PRODUCT.md

```markdown
# Product

[One or two sentences: what this is and who it is for.]

## Must always work
[Numbered. Each one is something a person does and what they should see.]

## Must never happen
[The disasters, in plain words.]

## Not part of this
[Things Claude might be tempted to add but should not.]

## Words we use
[Only words with a special meaning here.]

## Assumptions
[Choices Claude made that the owner has not confirmed.]
```

## docs/DESIGN.md

Covers both how it looks and how it is built. For a project with no screens, "look" means messages, output and names.

```markdown
# Design

## Feel
[A few words from the owner, and what they mean in practice.]

## Look
[Real colours, fonts, spacing and layout found in the code, and where they are defined. Or: output format, wording, exit codes.]

## Wording
[How it speaks to people, with one real example.]

## How it is built
[The main parts, and what happens from start to finish when someone uses it. Only what is slow to work out from the code.]

## Keep it this way
[Choices that look odd but are deliberate, with the reason.]

## Assumptions
```

For a set of documents, "How it is built" becomes the list of files, who each is for, and which facts they share. Keep all three docs short, and leave out headings that have nothing in them.

## docs/SECURITY.md

```markdown
# Security

## What we protect
[The data this holds and where it is stored. If there is nothing sensitive, say so.]

## Secrets
[Names of the secret settings and where they belong. Never the values.]

## Claude must ask first
[What the person said, plus the standing list: publishing, spending money, deleting data, new add-ons.]

## Known gaps
[Weak points seen while looking around, each with the file it is in. For example: no login, so anyone who can reach it can change everything.]

## If something goes wrong
[Who to tell, and the first step, such as replacing a leaked key.]

## Assumptions
```

If the project already has a `SECURITY.md` at the top level, leave it. That one tells outsiders how to report a problem. Link to it.

"Known gaps" is what you noticed, not a full security review. Say so in the doc.

## docs/DECISIONS.md

```markdown
# Decisions

Choices Claude made during the build. Newest first. Say which one you want changed.

| Choice | Why | To change it |
|---|---|---|
```

## Locks

Locks go in `.claude/settings.json`. Merge them into what is there. Add only `deny` (never) and `ask` (check with the person each time) rules. Never add `allow` rules, because Slothering must not give Claude more power than the person already chose.

Start from this and keep only what fits the project:

```json
{
  "permissions": {
    "deny": ["Read(.env)", "Read(.env.local)", "Bash(git push *)", "Bash(npm publish *)"]
  }
}
```

For a build that runs alone, use `deny`. An `ask` rule stops everything until the person answers, and they may be asleep. With setup only, `ask` is the friendlier choice for things like `git push`. Tell them how to undo a `deny`: delete the line, or ask Claude to.

Turn each "ask first" answer into a rule if a command matches it. Leave the rest as written rules, and tell the person which is which. Name the exact files. A pattern such as `.env.*` would also block the harmless `.env.example`.

Be honest about the limit: locks stop the usual ways of doing something, not every possible way. They are a seat belt, not a wall.

Check that the file is valid JSON when you are done.
