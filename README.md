# skill-learn

`skill-learn` is a post-task improvement skill for **Claude/Codex workflows**.

After you finish a task with another skill, invoke `skill-learn` to:
- extract concrete lessons from the current chat,
- convert them into executable rules,
- propose incremental edits to the original skill,
- show a diff first,
- apply changes only after explicit confirmation.

## Features

- Cross-compatible: works for both `.agents` and `.codex` skill ecosystems
- Strict lesson schema: `Rule`, `Anti-pattern`, `Correction`, `Trigger`, optional `Example`
- Safe incremental update policy (no full file rewrites)
- Diff-first confirmation gate before writing files
- Reference split pattern for long lessons (`SKILL.md` + `references/*`)

## Install

### Recommended (skills.sh)

```bash
npx skills add rxdaozhang/skill-learn
```

Install a specific skill if needed:

```bash
npx skills add rxdaozhang/skill-learn --skill skill-learn
```

### Option 1: npx from GitHub (no publish required)

```bash
npx github:rxdaozhang/skill-learn --target=codex
```

Or install to Claude-style skills:

```bash
npx github:rxdaozhang/skill-learn --target=agents
```

### Option 2: npx from npm (after publish)

```bash
npx skill-learn-installer --target=codex
```

### Installer options

```bash
--target=codex|agents|auto   # default: auto
--dir=/absolute/path         # custom skills directory
--force                      # overwrite existing skill-learn
```

## Usage

1. Use any task skill as usual.
2. At task closure, invoke `skill-learn`.
3. Provide target skill path explicitly, or let it infer from recent context.
4. Review the proposed diff.
5. Confirm to apply updates.

## Repository Structure

```text
skills/
  skill-learn/
    SKILL.md
    references/
      lesson-patterns.md
bin/
  install.mjs
skill-learn.skill
```

## Manual Install

Copy the `skills/skill-learn/` folder to one of:
- `$CODEX_HOME/skills/skill-learn`
- `~/.agents/skills/skill-learn`

## Changelog

### v0.1.0 - 2026-02-11

- Initial public release
- Added `skill-learn` skill for post-task self-improvement
- Added `npx` installer and GitHub install path
- Added skills.sh install instructions

## License

MIT
