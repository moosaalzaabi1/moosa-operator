export const REPO_URL = "https://github.com/moosaalzaabi1/moosa-operator";

export type Command = {
  name: string;
  motto: string;
  does: string;
  waits: string;
};

export const commands: Command[] = [
  {
    name: "/operator-audit",
    motto: "Read the account, propose the fixes. Execute nothing.",
    does: "Scans every repository you own for gaps such as missing docs, stale READMEs and failing structure, then produces an exact plan: per repo, per file, the gap and the fix.",
    waits: "Every write, push and pull request in the plan. The audit itself is read-only.",
  },
  {
    name: "/operator-repo",
    motto: "Create and maintain repositories to the professional standard.",
    does: "Creates and updates repositories, READMEs, docs, licenses, security and contributing guides. Changes go on a feature branch as a pull request.",
    waits: "Every write, with the exact path, branch and commit message shown first.",
  },
  {
    name: "/operator-issues",
    motto: "Triage what arrived. Draft, never post.",
    does: "Lists open issues and pull requests, classifies each one, proposes labels and drafts a reply for your review.",
    waits: "Each label and each reply, on that exact issue. Nothing is posted that you have not read word for word.",
  },
  {
    name: "/operator-release",
    motto: "Version bumps and CHANGELOG discipline, one yes at a time.",
    does: "Reads the CHANGELOG and version state, then drafts the next version and its entry. Every line traces to a real commit.",
    waits: "The commit, and separately the tag or release.",
  },
  {
    name: "/operator-trader",
    motto: "One guided pipeline around the trading skills.",
    does: "Wraps the trading skill flows from scanner through risk to broker, presenting each stage in plain words. Paper trading is the default. Not financial advice.",
    waits: "Each exact order, and only after the risk stage has passed that order.",
  },
  {
    name: "/operator-universe",
    motto: "Canon, lore and code, kept in agreement.",
    does: "Reads the canon, lore and code of moosa-devil-transformation, flags contradictions and drift, and drafts corrections. It never rewrites canon.",
    waits: "Each correction, committed on a feature branch as a pull request.",
  },
  {
    name: "/operator-evolve",
    motto: "Train itself on everything. Execute nothing without a yes.",
    does: "Reviews the outcomes of the operator's own actions, scores its recent work and drafts improvements to its own skills as pull requests.",
    waits: "Every merge. Evolve can never merge its own pull request, not even a small one.",
  },
];

export const executors = [
  "/operator-repo",
  "/operator-issues",
  "/operator-release",
  "/operator-trader",
  "/operator-universe",
];

export const evolveLoop = ["observe", "score", "draft", "pull request"];

export type Rule = {
  title: string;
  detail: string;
};

export const rules: Rule[] = [
  {
    title: "No consequential action without your typed yes",
    detail: "The yes is for that exact action, shown to you first. A broad earlier approval does not count.",
  },
  {
    title: "Evolve can never merge its own pull requests",
    detail: "You, and only you, merge an evolution. No other skill in the pack may do it either.",
  },
  {
    title: "Training may only strengthen the guardrails",
    detail: "An improvement that softens any rule here is rejected before you even see it.",
  },
  {
    title: "Brokerage connectors stay on \u201cNeeds approval\u201d",
    detail: "Never \u201cAlways allow\u201d. The same convention applies to the GitHub connector for writes.",
  },
  {
    title: "Paper trading is the default",
    detail: "Real money is a deliberate, explicit switch that you make knowingly.",
  },
  {
    title: "Keys live in environment variables",
    detail: "Never in the chat, the code or the repo.",
  },
  {
    title: "The suite runs offline",
    detail: "A test that needs the network is a bug.",
  },
  {
    title: "Not financial advice",
    detail: "Skills read public data and do arithmetic. You can lose money.",
  },
];

export type PlanAction = {
  title: string;
  repo: string;
  branch: string;
  commit: string;
};

export const planActions: PlanAction[] = [
  {
    title: "Add SECURITY.md",
    repo: "example-repo",
    branch: "docs/security-policy",
    commit: "Add security policy",
  },
  {
    title: "Refresh the README install section",
    repo: "example-repo",
    branch: "docs/readme-install",
    commit: "Update install instructions",
  },
  {
    title: "Add CHANGELOG.md",
    repo: "example-repo",
    branch: "docs/changelog",
    commit: "Start changelog",
  },
];

export const installSnippets = {
  claude: "https://github.com/moosaalzaabi1/moosa-operator\n\ninstall skill",
  claudeCode:
    "/plugin marketplace add moosaalzaabi1/moosa-operator\n/plugin install moosa-operator@moosa-operator",
  suite: "python3 -m unittest discover -s tests -v",
};

export const related = [
  {
    name: "moosa-devil-transformation",
    href: "https://github.com/moosaalzaabi1/moosa-devil-transformation",
    note: "The universe this pack serves",
  },
  {
    name: "day-trader-skill",
    href: "https://github.com/moosaalzaabi1/day-trader-skill",
    note: "Trading flows the trader command wraps",
  },
  {
    name: "trader-skill",
    href: "https://github.com/moosaalzaabi1/trader-skill",
    note: "Trading flows the trader command wraps",
  },
  {
    name: "ECC",
    href: "https://github.com/moosaalzaabi1/ECC",
    note: "The agent harness conventions this pack follows",
  },
];

export const contact = [
  { label: "Website", value: "craftqueue.polsia.app", href: "https://craftqueue.polsia.app/" },
  { label: "Email", value: "moosasarhan81@gmail.com", href: "mailto:moosasarhan81@gmail.com" },
  { label: "X", value: "@MoosaWound", href: "https://twitter.com/MoosaWound" },
];
