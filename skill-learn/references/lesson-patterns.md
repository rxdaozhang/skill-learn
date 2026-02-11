# Lesson Patterns Reference

Use these patterns to convert chat history into executable updates for a target skill.

## Good Lesson Template

- `Rule`: [imperative behavior]
- `Anti-pattern`: [specific observed failure]
- `Correction`: [concrete change to instruction/workflow]
- `Trigger`: [condition that activates this rule]
- `Example`: [optional short real case]

## Strong vs Weak Lessons

### Strong

- `Rule`: Request one explicit decision when target skill inference has multiple candidates.
- `Anti-pattern`: Proceeding with inferred target when two similarly named skills exist.
- `Correction`: Stop and ask for exact path or skill name before proposing edits.
- `Trigger`: More than one plausible skill directory match.
- `Example`: `skill-creator` and `skill-creator-v2` both match query.

### Weak (Reject)

- `Rule`: Be more careful.
- `Anti-pattern`: Mistakes happened.
- `Correction`: Improve quality.
- `Trigger`: Whenever needed.

Reason to reject: not testable, not actionable, no concrete evidence.

## Mapping Failures to Updates

1. Identify the exact moment of rework in chat history.
2. Write one rule that would have prevented that rework.
3. Choose a minimal insertion point in target `SKILL.md`.
4. If detail is lengthy, put canonical detail into `references/skill-learn-lessons.md` and keep a short pointer in `SKILL.md`.

## Safe Incremental Update Pattern

1. Locate `## Lessons Learned` or equivalent section.
2. If found, append/update only bounded bullets for new lesson entries.
3. If missing, append a new `## Lessons Learned` section at file end.
4. Avoid modifying unrelated sections.

## Diff-First Confirmation Checklist

Before write proposal is accepted, ensure output includes:

1. Target file paths.
2. Brief rationale linked to chat evidence.
3. Unified diff snippet.
4. Explicit confirmation request.

If confirmation is not provided, do not write files.
