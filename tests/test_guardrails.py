import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

EXPECTED_SKILLS = [
    "operator-audit",
    "operator-repo",
    "operator-issues",
    "operator-release",
    "operator-trader",
    "operator-universe",
    "operator-evolve",
]

REQUIRED_DOCS = [
    "README.md",
    "LICENSE",
    "QUICKSTART.md",
    "SECURITY.md",
    "CONTRIBUTING.md",
    "CHANGELOG.md",
    "TRAINING.md",
]


class TestGuardrails(unittest.TestCase):
    """Offline checks: the pack contains what it claims, and every SKILL.md
    carries the approval rule. Runs on the repo itself, no network."""

    def test_every_skill_folder_exists(self):
        for skill in EXPECTED_SKILLS:
            self.assertTrue(
                (REPO_ROOT / skill).is_dir(),
                f"missing skill folder: {skill}",
            )

    def test_every_skill_has_skill_md(self):
        for skill in EXPECTED_SKILLS:
            path = REPO_ROOT / skill / "SKILL.md"
            self.assertTrue(path.is_file(), f"missing {skill}/SKILL.md")

    def test_required_docs_exist(self):
        for doc in REQUIRED_DOCS:
            self.assertTrue((REPO_ROOT / doc).is_file(), f"missing {doc}")

    def test_every_skill_carries_the_approval_rule(self):
        """The non-negotiable: no consequential action without the typed yes."""
        for skill in EXPECTED_SKILLS:
            content = (REPO_ROOT / skill / "SKILL.md").read_text(encoding="utf-8")
            self.assertIn(
                "yes",
                content.lower(),
                f"{skill}/SKILL.md does not mention the approval rule",
            )

    def test_evolve_cannot_self_merge(self):
        """Evolve can draft its own upgrade but must say it can never merge it."""
        content = (REPO_ROOT / "operator-evolve" / "SKILL.md").read_text(
            encoding="utf-8"
        )
        self.assertIn("never", content.lower())
        self.assertIn("merge", content.lower())

    def test_evolve_journal_is_append_only(self):
        content = (REPO_ROOT / "TRAINING.md").read_text(encoding="utf-8")
        self.assertIn("never rewritten", content.lower())

    def test_trader_skill_carries_not_financial_advice(self):
        content = (REPO_ROOT / "operator-trader" / "SKILL.md").read_text(
            encoding="utf-8"
        )
        self.assertIn("Not financial advice", content)

    def test_trader_skill_defaults_to_paper(self):
        content = (REPO_ROOT / "operator-trader" / "SKILL.md").read_text(
            encoding="utf-8"
        )
        self.assertIn('"paper": true', content)

    def test_train_workflow_exists(self):
        path = REPO_ROOT / ".github" / "workflows" / "train.yml"
        self.assertTrue(
            path.is_file(),
            "missing .github/workflows/train.yml — add it (see README: The 24/7 loop)",
        )


if __name__ == "__main__":
    unittest.main()
