# Changelog

All notable changes to moosa-operator are documented here.

## [0.2.0] - 2026-12-04

### Added

- `operator-evolve` — the self-training skill: reviews outcomes, scores its own work, drafts improvements as PRs it can never merge without the user's typed yes
- `TRAINING.md` — append-only training journal, the operator's memory across sessions
- Daily 03:00 UTC scheduled run: offline guardrail suite plus a check that every SKILL.md still carries the approval rule
- New hard rules: evolve can never merge its own PRs; training may only strengthen the guardrails

## [0.1.0] - 2026-12-04

### Added

- Repository created as the super agent skill pack
- Six skills: operator-audit, operator-repo, operator-issues, operator-release, operator-trader, operator-universe
- Human-in-the-loop guardrails baked into every SKILL.md
- README, QUICKSTART, SECURITY, CONTRIBUTING, LICENSE, tests skeleton
