# Contributing

## Run the tests before you push

The suite runs offline. No network, no API keys, nothing to pip install:

```bash
python3 -m unittest discover -s tests -v
```

Keep it green. A pull request that fails the suite does not get merged.

## Adding a new skill

1. Create a folder at the repo root named `operator-<thing>`.
2. Add a `SKILL.md` with YAML frontmatter. `name:` must match the folder name, and `description:` must be a real explanation (a few sentences), not a fragment.
3. Every skill must carry the approval rule: no consequential action without the user's typed `yes` for that exact action, shown the exact plan first.
4. Write tools as plain standard-library Python. Add `tests/test_<thing>.py` that runs offline. Never make the suite depend on the network.
5. Update the command table in `README.md` so the docs stay honest about what the repo contains.

## The safety convention (do not weaken it)

- No consequential action without the user's typed `yes` for that exact action.
- Connectors stay on "Needs approval", never "Always allow".
- Paper trading is the default in anything that touches trading.
- Keys live in environment variables, never in the chat, the code, or the repo.

If a change makes any of those rules weaker, it will be rejected no matter how nice the rest of the pull request is.

## Commits and pull requests

Small, focused pull requests against `main`. Say what changed and why. If a test had to change, explain why in the pull request body.

## License

MIT. By contributing you agree your contributions are MIT licensed too.
