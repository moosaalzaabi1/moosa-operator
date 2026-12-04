import { CodeBlock } from "@/components/code-block";
import { SectionHeading } from "@/components/section-heading";
import { installSnippets, rules } from "@/lib/content";

export function HardRules() {
  return (
    <section id="rules" aria-labelledby="rules-title" className="bg-foreground text-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-16 md:px-8 md:py-24">
        <SectionHeading
          id="rules-title"
          label="Hard rules"
          title="Never weakened. Not even by training."
          inverted
        >
          <p>These hold for every command in the pack, including the one that rewrites the others.</p>
        </SectionHeading>

        <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {rules.map((rule) => (
            <li key={rule.title} className="flex flex-col gap-1 border-t border-background/25 pt-4">
              <h3 className="font-mono text-base font-semibold">{rule.title}</h3>
              <p className="text-background/75">{rule.detail}</p>
            </li>
          ))}
        </ul>

        <div className="grid gap-6 border-t border-background/25 pt-10 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-lg font-semibold">Checked by an offline suite</h3>
            <p className="text-pretty text-background/75">
              The guardrail tests confirm that every skill folder and SKILL.md exists and carries
              the approval rule, that evolve cannot merge its own work, that the trader defaults to
              paper and carries the not-financial-advice notice, and that the training journal is
              append-only.
            </p>
          </div>
          <CodeBlock code={installSnippets.suite} label="Run the guardrail suite" />
        </div>
      </div>
    </section>
  );
}
