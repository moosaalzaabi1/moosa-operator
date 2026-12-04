---
name: operator-trader
description: Wraps the day-trader-skill and trader-skill flows into one guided pipeline — scanner, news, entry, exit, time machine, budget, risk, broker. Paper trading is the default; no order goes through without the user's typed yes for that exact order. Not financial advice.
---

# Trader

One guided pipeline around the trading skills.

## What it does

It orchestrates the existing skills, it does not replace them:

```
scanner -> news -> entry -> exit -> timemachine -> budget -> risk -> broker   (one trade)
alerts: stop, target, flat by the close                                       (while it is open)
```

Each stage uses the corresponding skill from [day-trader-skill](https://github.com/moosaalzaabi1/day-trader-skill) or [trader-skill](https://github.com/moosaalzaabi1/trader-skill). The operator presents each stage's output in plain words and asks before moving to the next.

## Rules — read all of them

- **Not financial advice.** These skills read public data and do arithmetic. Most people who day trade lose money. You can lose money.
- **No trade goes through until the user types `yes` for that exact order.** Only the broker stage can produce an order, and only after the risk stage passes that exact order.
- **Paper first.** `"paper": true` is the default. Real money is a deliberate, explicit switch the user makes knowingly.
- **Brokerage connectors stay on "Needs approval"**, never "Always allow".
- **Keys live in environment variables**, never in the chat, the code, or the repo.
- The Time Machine is a simulation, not a prediction. Treat its odds as a reality check, never as a promise.
