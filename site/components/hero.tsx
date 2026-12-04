import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ApprovalGate } from "@/components/approval-gate";
import { REPO_URL } from "@/lib/content";

function delay(ms: number) {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <p
          className="rise font-mono text-sm uppercase tracking-widest text-muted-foreground"
          style={delay(0)}
        >
          Claude skill pack · MIT
        </p>
        <h1
          className="rise text-balance font-mono text-3xl font-semibold leading-tight md:text-4xl xl:text-5xl xl:leading-tight"
          style={delay(80)}
        >
          The operator does the thinking and the typing.{" "}
          <span className="text-primary">You give the yes.</span>
        </h1>
        <p className="rise max-w-xl text-pretty text-lg text-muted-foreground" style={delay(160)}>
          Seven commands that audit, manage and orchestrate the Moosa Alzaabi GitHub universe. Each
          one drafts the exact plan, then stops. Nothing is pushed, merged, posted or ordered until
          you type yes for that exact action.
        </p>
        <div className="rise flex flex-wrap items-center gap-3" style={delay(240)}>
          <a
            href="#install"
            className="rounded-sm bg-primary px-5 py-3 font-mono text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Install the pack
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-foreground/40 px-5 py-3 font-mono text-sm font-semibold hover:bg-foreground hover:text-background"
          >
            Read the source
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="rise flex flex-col gap-4" style={delay(320)}>
        <ApprovalGate />
        <p className="text-sm text-muted-foreground">
          Demonstration only. This page runs nothing and connects to nothing; the plan above is an
          example of what the audit drafts.
        </p>
      </div>
    </section>
  );
}
