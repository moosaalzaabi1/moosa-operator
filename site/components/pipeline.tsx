import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { evolveLoop, executors } from "@/lib/content";

function Step({ children, first = false }: { children: ReactNode; first?: boolean }) {
  return (
    <li className="flex flex-col items-center gap-3 lg:flex-row">
      {first ? null : (
        <ArrowRight aria-hidden="true" className="size-5 shrink-0 rotate-90 text-muted-foreground lg:rotate-0" />
      )}
      {children}
    </li>
  );
}

function Node({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm border border-foreground/30 bg-card px-4 py-2.5 text-center font-mono text-sm">
      {children}
    </span>
  );
}

function Gate({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm bg-primary px-4 py-2.5 text-center font-mono text-sm font-semibold uppercase tracking-widest text-primary-foreground">
      {children}
    </span>
  );
}

export function Pipeline() {
  return (
    <section id="pipeline" aria-labelledby="pipeline-title" className="border-y border-border bg-muted/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-16 md:px-8 md:py-24">
        <SectionHeading id="pipeline-title" label="The pipeline" title="One gate, in the same place every time.">
          <p>
            The audit is the entry point: it reads the account and proposes. The other commands
            execute, but only after you approve the exact plan, and only the plan you approved.
          </p>
        </SectionHeading>

        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
            From audit to action
          </h3>
          <ol className="flex flex-col items-center gap-3 lg:flex-row lg:flex-wrap">
            <Step first>
              <Node>/operator-audit</Node>
            </Step>
            <Step>
              <Node>drafted plan</Node>
            </Step>
            <Step>
              <Gate>Your yes</Gate>
            </Step>
            <Step>
              <ul
                aria-label="Commands that execute an approved plan"
                className="flex flex-wrap justify-center gap-2 rounded-sm border border-dashed border-foreground/40 p-2 lg:max-w-md lg:justify-start"
              >
                {executors.map((name) => (
                  <li key={name} className="rounded-sm bg-card px-3 py-1.5 font-mono text-sm">
                    {name}
                  </li>
                ))}
              </ul>
            </Step>
          </ol>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
            The evolve loop
          </h3>
          <ol className="flex flex-col items-center gap-3 lg:flex-row lg:flex-wrap">
            {evolveLoop.map((stage, index) => (
              <Step key={stage} first={index === 0}>
                <Node>{stage}</Node>
              </Step>
            ))}
            <Step>
              <Gate>Your yes to merge</Gate>
            </Step>
          </ol>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            Evolve sits on top of the other six. It reviews outcomes, scores its own work and drafts
            improvements to its own skills, recording each run in an append-only training journal.
            Its pull requests wait at the same gate, and it can never merge one itself.
          </p>
        </div>
      </div>
    </section>
  );
}
