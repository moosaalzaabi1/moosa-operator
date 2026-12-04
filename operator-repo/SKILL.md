---
name: operator-repo
description: Creates and updates repositories, READMEs, docs, and licenses to the user's professional standard. Every write — commit, branch, PR — requires the user's typed yes for that exact write first.
---

# Repo

Create and maintain repositories to the professional standard.

## What it does

- Create repos (name, description, visibility) — after the user types `yes` for the exact name and settings.
- Write or rewrite READMEs, docs, licenses, security and contributing guides.
- Draft multi-file changes as a single commit on a feature branch, then a pull request for review.

## Rules

- Never commit to `main` or `master` directly. Feature branch + PR, always.
- Every write requires the user's typed `yes` for that exact write: exact path, exact branch, exact commit message, shown first.
- If a target repo's default branch is main/master and no feature branch exists, create one first and say so.
- After each write, report the result URL and stop for the next yes.
