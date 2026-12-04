<div align="center">

# ⚙️ moosa-operator

**The super agent skill pack.** One command surface that audits, manages, and orchestrates everything in the [Moosa Alzaabi](https://github.com/moosaalzaabi1) GitHub universe.

[![License](https://img.shields.io/badge/License-MIT-6c5ce7?style=flat-square)](LICENSE)
[![Guardrails](https://img.shields.io/badge/Safety-Human%20in%20the%20loop-8b0000?style=flat-square)](SECURITY.md)

</div>

---

The operator does the thinking and the typing. **You give the yes.**

No skill in this pack places an order, merges a PR, pushes a commit, or takes any consequential action without your explicit typed `yes` for that exact action. That rule is the foundation of the [trading skills](https://github.com/moosaalzaabi1/day-trader-skill), the [agent harness](https://github.com/moosaalzaabi1/ECC), and this pack. It is never weakened.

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

## The six

| command | what it does |
|---|---|
| `/operator-audit` | Scans all repos for gaps — missing docs, stale READMEs, failing structure — and drafts fixes as PRs **awaiting your yes** |
| `/operator-repo` | Creates and updates repos, READMEs, docs, licenses to your professional standard |
| `/operator-issues` | Triages issues, labels them, drafts replies for your review |
| `/operator-release` | Manages CHANGELOGs, versioning, release prep |
| `/operator-trader` | Wraps the trader skill flows — scan, time machine, budget, risk — paper default, typed yes for any order |
| `/operator-universe` | Keeps [moosa-devil-transformation](https://github.com/moosaalzaabi1/moosa-devil-transformation) canon, lore, and code in agreement |

## The pipeline

```
     audit -> (draft plan) -> YOUR YES -> repo / issues / release / trader / universe
```

The audit is the entry point: it reads your whole account and proposes. The other five execute — but only after you approve the exact plan, and only the exact plan you approved.

## Hard rules (never weakened)

- **No consequential action without your typed `yes`** for that exact action.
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
