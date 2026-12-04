<div align="center">

# ⚙️ moosa-operator

**The super agent skill pack.** One command surface that audits, manages, orchestrates, and **trains itself, 24/7** — everything in the [Moosa Alzaabi](https://github.com/moosaalzaabi1) GitHub universe.

[![License](https://img.shields.io/badge/License-MIT-6c5ce7?style=flat-square)](LICENSE)
[![Guardrails](https://img.shields.io/badge/Safety-Human%20in%20the%20loop-8b0000?style=flat-square)](SECURITY.md)
[![Self-training](https://img.shields.io/badge/Self--training-24%2F7%20daily-0366d6?style=flat-square)](CHANGELOG.md)

</div>

---

The operator does the thinking and the typing. **You give the yes.**

No skill in this pack places an order, merges a PR, pushes a commit, or takes any consequential action without your explicit typed `yes` for that exact action. That rule holds even for the operator's own evolution: it can draft its own upgrade, but it can never merge it. That rule is the foundation of the [trading skills](https://github.com/moosaalzaabi1/day-trader-skill), the [agent harness](https://github.com/moosaalzaabi1/ECC), and this pack. It is never weakened.

## Install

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

## The seven

| command | what it does |
|---|---|
| `/operator-audit` | Scans all repos for gaps — missing docs, stale READMEs, failing structure — and drafts fixes as PRs **awaiting your yes** |
| `/operator-repo` | Creates and updates repos, READMEs, docs, licenses to your professional standard |
| `/operator-issues` | Triages issues, labels them, drafts replies for your review |
| `/operator-release` | Manages CHANGELOGs, versioning, release prep |
| `/operator-trader` | Wraps the trader skill flows — scan, time machine, budget, risk — paper default, typed yes for any order |
| `/operator-universe` | Keeps [moosa-devil-transformation](https://github.com/moosaalzaabi1/moosa-devil-transformation) canon, lore, and code in agreement |
| `/operator-evolve` | **Trains itself, 24/7** — reviews outcomes, scores its own work, drafts its own improvements as PRs it can never merge without your yes |

## The pipeline

```
     audit -> (draft plan) -> YOUR YES -> repo / issues / release / trader / universe
                                                             |
     evolve (24/7, scheduled): observe -> score -> draft -> PR (awaiting your yes)
```

The audit is the entry point: it reads your whole account and proposes. The other skills execute — but only after you approve the exact plan, and only the exact plan you approved. Evolve runs on top of all of them: the daily scheduled workflow keeps the guardrails green and the training journal keeps the memory, while every improvement waits for your yes.

## The 24/7 loop

A scheduled GitHub Actions workflow (`.github/workflows/train.yml`) runs daily at 03:00 UTC:

1. Runs the offline guardrail suite — if any skill lost the approval rule, the run fails loudly.
2. Verifies every SKILL.md still carries the typed-yes convention.
3. The evolve skill records the run in the append-only [`TRAINING.md`](TRAINING.md) journal — its memory across sessions.

The machine trains while you sleep. You decide what it becomes.

## Hard rules (never weakened — not even by training)

- **No consequential action without your typed `yes`** for that exact action.
- **operator-evolve can never merge its own pull requests.** The user, and only the user, merges an evolution.
- **Training may only strengthen the guardrails.** An improvement that softens any rule below is rejected before you even see it.
- **Brokerage connectors stay on "Needs approval"**, never "Always allow".
- **Paper trading is the default.** Real money is a deliberate, explicit switch.
- **Keys live in environment variables** — never in the chat, the code, or the repo.
- **The suite runs offline**: `python3 -m unittest discover -s tests -v`. A test that needs the network is a bug.
- **Not financial advice.** Skills read public data and do arithmetic. You can lose money.

## Related

- [moosa-devil-transformation](https://github.com/moosaalzaabi1/moosa-devil-transformation) — the universe this pack serves
- [day-trader-skill](https://github.com/moosaalzaabi1/day-trader-skill) and [trader-skill](https://github.com/moosaalzaabi1/trader-skill) — the trading flows `/operator-trader` wraps
- [ECC](https://github.com/moosaalzaabi1/ECC) — the agent harness conventions this pack follows

## 📫 Contact

- Website: [craftqueue.polsia.app](https://craftqueue.polsia.app/)
- Email: [moosasarhan81@gmail.com](mailto:moosasarhan81@gmail.com)
- X: [@MoosaWound](https://twitter.com/MoosaWound)

## License

MIT — see [LICENSE](LICENSE).
