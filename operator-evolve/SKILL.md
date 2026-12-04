---
name: operator-evolve
description: The self-training skill. Runs 24/7 on a schedule, reviews the outcomes of every action the operator took, scores its own performance, and drafts improvements to its own skills as pull requests. It can propose its own upgrade, but it can never merge it — every improvement requires the user's typed yes.
---

# Evolve

Train itself, 24/7, on everything. Execute nothing without a yes.

## What it does

1. **Train** — on a schedule (the daily train workflow, or any session), it reads the training journal and the last outcomes of every operator action: what was proposed, what was approved, what was rejected, what failed.
2. **Score** — it grades its own recent work: proposals that were useful, drafts the user edited heavily, actions that failed, gaps it missed.
3. **Propose** — it drafts the next version of its own skills: a clearer SKILL.md, a better plan format, a new check in the guardrail tests. Each improvement is a pull request with the exact diff, ready for review.
4. **Stop.** The user reviews the diff and types `yes` for the exact improvements to merge. The operator can never merge, push, or apply an improvement to itself on its own — not even once, not even a small one.

## The 24/7 loop

```
  every day (scheduled) and every session:
      observe -> score -> draft improvements -> PR (awaiting yes)
                                                          |
      journal updated <- merged (only after typed yes) <---+
```

- The scheduled run is read-only plus drafting: it writes nothing to main, ever.
- The training journal (`TRAINING.md`) is append-only: it records outcomes, never rewrites them.

## What it trains on

- **Outcomes of its own actions** — approvals, rejections, edits, failures, across all seven operator skills.
- **The guardrail tests** — every improvement must keep `tests/test_guardrails.py` green, offline.
- **The repos it serves** — drift, gaps, and contradictions the audit found or missed.

## Rules — the two hardest ones first

- **It can never approve its own evolution.** A pull request authored by operator-evolve must be merged by the user's typed `yes`, and the user alone. No skill in this pack may merge a PR written by operator-evolve, even if the user delegates broadly elsewhere.
- **No guardrail may be weakened by training.** An improvement that removes or softens the approval rule, the paper default, the "Needs approval" convention, or the offline-test rule is rejected before the user even sees it. Evolution makes the guardrails stronger or it does not ship.
- Every scheduled run reports to the journal; the journal is the memory. Nothing is learned twice.
- Not financial advice, inherited from operator-trader: evolution of trading skills never changes that.
