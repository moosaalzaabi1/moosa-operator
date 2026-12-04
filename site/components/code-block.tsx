"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied" | "failed";

const labels: Record<CopyState, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
};

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const [state, setState] = useState<CopyState>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-background/30 bg-foreground text-background">
      <div className="flex items-center justify-between gap-4 border-b border-background/20 px-4 py-2">
        <p className="font-mono text-sm text-background/75">{label}</p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1 font-mono text-sm text-background/85 hover:bg-background/10 hover:text-background focus-visible:outline-accent"
        >
          {state === "copied" ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          <span aria-live="polite">{labels[state]}</span>
          <span className="sr-only">: {label}</span>
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={label}
        className="overflow-x-auto px-4 py-4 font-mono text-sm leading-relaxed focus-visible:outline-accent"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
