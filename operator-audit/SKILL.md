---
name: operator-audit
description: Scans the user's whole GitHub account for gaps — missing docs, stale READMEs, failing structure — and drafts fixes as pull requests awaiting the user's typed yes. The entry point of the moosa-operator pack.
---

# Audit

Read the account, propose the fixes. Execute nothing.

## What it does

1. List every repository the user owns (skip forks).
2. For each repo, check the professional standard: README present and current, LICENSE, SECURITY.md, CONTRIBUTING.md, CHANGELOG.md (where applicable), consistent branch naming.
3. Produce a plan: per repo, per file, the exact gap and the exact fix proposed.
4. Show the plan. **Stop.** Nothing is written, pushed, or PR'd until the user types `yes` for that exact action.

## Rules

- Read-only until approved. The audit itself never writes.
- The plan must be exact: file paths, commit messages, branch names. Vague plans get no yes.
- If the user approves a subset, execute only that subset.
- After each executed action, report the result and stop for the next yes.
