# Quickstart

The five-minute path from install to your first audited — and approved — action.

## 0. What you need

- Claude Code (or paste any SKILL.md into a chat for the method alone)
- A GitHub connector with `repo` scope, set to **"Needs approval"** for writes
- Five minutes

## 1. Install

Paste this into Claude:

```
https://github.com/moosaalzaabi1/moosa-operator

install skill
```

Or, in Claude Code:

```
/plugin marketplace add moosaalzaabi1/moosa-operator
/plugin install moosa-operator@moosa-operator
```

## 2. Prove the install is healthy

```bash
python3 -m unittest discover -s tests -v
```

All green means the guardrail checks arrived intact.

## 3. Your first audit (two minutes)

Run:

```
/operator-audit
```

It reads your whole account — repos, docs, structure — and produces a plan:

- What is missing, stale, or broken
- The exact fix it proposes, file by file
- **Nothing is executed yet**

## 4. Approve, precisely

Read the plan. If you agree, type `yes` for the exact action (or actions) you want. The operator executes only what you approved, shows you the result, and stops for the next yes.

## 5. Put it to work on a schedule

- `/operator-issues` — triage what arrived overnight, drafts replies for your review
- `/operator-release` — when a release is near, it preps the CHANGELOG and version bump for your yes
- `/operator-trader` — wraps the day-trader flows; paper default, typed yes for any order

## The fine print, once more

No consequential action without your typed `yes` for that exact action. Brokerage connectors stay on "Needs approval", never "Always allow". Keys live in environment variables. Not financial advice. The README's Hard rules section has the full list.
