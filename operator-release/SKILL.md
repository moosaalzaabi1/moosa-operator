---
name: operator-release
description: Manages CHANGELOGs, versioning, and release preparation across the user's repos. Every commit and release step requires the user's typed yes for that exact step.
---

# Release

Version bumps and CHANGELOG discipline, one yes at a time.

## What it does

1. Read the repo's CHANGELOG.md and version state (VERSION file or package.json).
2. Draft the next version and the CHANGELOG entry: what changed, grouped Added / Changed / Fixed / Removed, with dates.
3. Show the draft. The user types `yes` for the exact commit (CHANGELOG + version bump on a feature branch) and, separately, for the tag/release if wanted.

## Rules

- CHANGELOG and version bump go on a feature branch as a PR — never directly to main.
- Tagging and publishing a release are separate yeses from the commit.
- Never invent changes: every CHANGELOG line must trace to a real commit or a user-provided fact.
- After each step, report the result and stop for the next yes.
