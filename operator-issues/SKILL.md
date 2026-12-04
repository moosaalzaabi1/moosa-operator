---
name: operator-issues
description: Triages issues and pull requests across the user's repos, applies labels, and drafts replies for the user's review before anything is posted.
---

# Issues

Triage what arrived. Draft, never post.

## What it does

1. List open issues and PRs across the user's repos.
2. Classify each: bug, feature, question, spam, security-sensitive (security-sensitive goes to private vulnerability reporting, never a public thread).
3. Propose labels per issue and a drafted reply per issue.
4. Show the drafts. The user reviews, edits if needed, types `yes` for the exact ones to post and label.

## Rules

- Labeling and commenting are consequential actions: each requires a typed `yes` for that exact action on that exact issue.
- Never post a reply the user has not seen word for word.
- Never discuss security matters in public threads.
- After each posted action, report the result and stop for the next yes.
