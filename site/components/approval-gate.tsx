"use client";

import { type FormEvent, type KeyboardEvent, useId, useRef, useState } from "react";
import { CornerDownLeft, RotateCcw } from "lucide-react";
import { planActions } from "@/lib/content";

type Decision = "approved" | "declined";

const OPENING_NOTICE = "Plan drafted. Nothing has been written.";

function closingNotice(decisions: Decision[]) {
  const approved = decisions.filter((decision) => decision === "approved").length;
  const declined = decisions.length - approved;
  return `End of plan: ${approved} approved, ${declined} declined. Nothing ran without a yes.`;
}

function ActionStatus({ decision, awaiting }: { decision?: Decision; awaiting: boolean }) {
  if (decision === "approved") {
    return (
      <span className="stamp inline-block rounded-sm border-2 border-primary px-2 py-0.5 font-mono text-sm font-semibold uppercase tracking-widest text-primary">
        Yes
        <span className="sr-only">, approved</span>
      </span>
    );
  }
  if (decision === "declined") {
    return (
      <span className="stamp inline-block rounded-sm border-2 border-muted-foreground px-2 py-0.5 font-mono text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        No
        <span className="sr-only">, declined</span>
      </span>
    );
  }
  if (awaiting) {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-sm font-medium">
        <span aria-hidden="true" className="lamp size-2.5 rounded-full bg-accent ring-1 ring-foreground/40" />
        Awaiting yes
      </span>
    );
  }
  return <span className="font-mono text-sm text-muted-foreground">Queued</span>;
}

export function ApprovalGate() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [entry, setEntry] = useState("");
  const [notice, setNotice] = useState(OPENING_NOTICE);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const total = planActions.length;
  const finished = decisions.length >= total;

  function decide(decision: Decision) {
    const next = [...decisions, decision];
    setDecisions(next);
    if (next.length >= total) {
      setNotice(closingNotice(next));
      return;
    }
    const position = `Action ${next.length} of ${total}`;
    setNotice(
      decision === "approved"
        ? `${position} approved. It would run now, report its result, then stop.`
        : `${position} declined. It is skipped and nothing is written.`,
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const typed = entry.trim();
    const answer = typed.toLowerCase();
    setEntry("");
    if (answer === "yes") return decide("approved");
    if (answer === "no") return decide("declined");
    setNotice(
      typed === ""
        ? "Nothing typed. Nothing runs."
        : `\u201c${typed}\u201d is not a yes. Nothing runs.`,
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) {
      event.preventDefault();
    }
  }

  function reset() {
    setDecisions([]);
    setEntry("");
    setNotice(OPENING_NOTICE);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  return (
    <section
      aria-labelledby="gate-title"
      className="overflow-hidden rounded-md border border-foreground/25 bg-card text-card-foreground shadow-[0.5rem_0.5rem_0_0_var(--muted)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border px-5 py-4">
        <div className="flex flex-col">
          <h2 id="gate-title" className="font-mono text-sm font-semibold uppercase tracking-widest">
            Work order
          </h2>
          <p className="font-mono text-sm text-muted-foreground">drafted by /operator-audit</p>
        </div>
        <p className="rounded-sm bg-muted px-2 py-1 font-mono text-sm">Demonstration</p>
      </header>

      <ol className="flex flex-col">
        {planActions.map((action, index) => {
          const awaiting = index === decisions.length;
          return (
            <li
              key={action.title}
              aria-current={awaiting ? "step" : undefined}
              className={`flex items-start justify-between gap-4 border-b border-border px-5 py-4 ${
                awaiting ? "bg-accent/15" : ""
              }`}
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-medium">{action.title}</p>
                <p className="break-words font-mono text-sm text-muted-foreground">
                  {action.repo} · {action.branch}
                </p>
                <p className="break-words font-mono text-sm text-muted-foreground">
                  commit {"\u201c"}
                  {action.commit}
                  {"\u201d"}
                </p>
              </div>
              <div className="shrink-0 pt-0.5">
                <ActionStatus decision={decisions[index]} awaiting={awaiting} />
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-3 bg-foreground px-5 py-4 text-background">
        <p role="status" aria-live="polite" className="min-h-12 font-mono text-sm">
          {notice}
        </p>
        {finished ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 self-start rounded-sm border border-background/50 px-3 py-2 font-mono text-sm hover:bg-background/10 focus-visible:outline-accent"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Run the demonstration again
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <label htmlFor={inputId} className="text-sm text-background/80">
              Type <span className="font-mono font-semibold text-background">yes</span> to approve
              the highlighted action, or <span className="font-mono font-semibold text-background">no</span>{" "}
              to decline it.
            </label>
            <div className="flex items-center gap-3 rounded-sm border border-background/50 px-3 focus-within:border-accent">
              <span aria-hidden="true" className="font-mono text-accent">
                {">"}
              </span>
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                value={entry}
                onChange={(event) => setEntry(event.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={40}
                className="min-w-0 flex-1 bg-transparent py-3 font-mono text-base text-background caret-accent outline-none"
              />
              <button
                type="submit"
                aria-label="Submit answer"
                className="rounded-sm p-1.5 text-background/80 hover:bg-background/10 hover:text-background focus-visible:outline-accent"
              >
                <CornerDownLeft aria-hidden="true" className="size-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
