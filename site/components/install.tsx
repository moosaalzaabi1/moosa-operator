import { CodeBlock } from "@/components/code-block";
import { SectionHeading } from "@/components/section-heading";
import { installSnippets } from "@/lib/content";

export function Install() {
  return (
    <section
      id="install"
      aria-labelledby="install-title"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24"
    >
      <SectionHeading id="install-title" label="Install" title="Install it, then run the audit first.">
        <p>
          The audit reads the account and produces a plan. Nothing is executed until you approve an
          action from it.
        </p>
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="font-mono text-base font-semibold">Paste into Claude</h3>
          <CodeBlock code={installSnippets.claude} label="Message to paste into Claude" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="font-mono text-base font-semibold">Or, in Claude Code</h3>
          <CodeBlock code={installSnippets.claudeCode} label="Claude Code commands" />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-foreground/25 pt-8">
        <h3 className="font-mono text-base font-semibold">What you need</h3>
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5">
          <li>
            Claude Code. Without it, you can paste any single SKILL.md into a chat to use the method
            alone.
          </li>
          <li>
            A GitHub connector with <code className="font-mono text-sm">repo</code> scope, set to{" "}
            {"\u201cNeeds approval\u201d"} for writes.
          </li>
        </ul>
        <p className="max-w-2xl">
          Then run <code className="font-mono text-sm font-semibold">/operator-audit</code>, read the
          plan, and type yes for the exact actions you want.
        </p>
      </div>
    </section>
  );
}
