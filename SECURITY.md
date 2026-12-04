# Security Policy

## Reporting a vulnerability

Do not open a public issue for anything security related. Use GitHub's private vulnerability reporting instead: open the Security tab of this repository and choose Report a vulnerability.

Please include what the problem is, where it lives, how to reproduce it, and what you already tried. You should hear back within a few days. Please do not disclose the issue publicly before it is addressed.

## What counts as a security issue here

- Any path where a skill in this pack can push a commit, merge a PR, create a repo, or place an order without the user typing `yes` for that exact action.
- Anything that makes the "Needs approval" GitHub or brokerage permission unnecessary or bypasses it.
- Secrets or API keys committed to the repo, pasted into a chat, or written to disk by a tool.
- A script that downloads something and executes it without review.

## Hard rules this repo keeps

- Every consequential action requires the user's typed `yes` for that exact action — shown the exact plan first.
- GitHub and brokerage connectors stay on "Needs approval", never "Always allow".
- Paper trading is the default in anything that touches trading.
- Keys live in environment variables, never in the chat, the code, or the repo.
- The test suite runs offline. If a test needs the network, that is a bug.
