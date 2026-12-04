import { ArrowUpRight } from "lucide-react";
import { REPO_URL } from "@/lib/content";

const links = [
  { href: "#commands", label: "Commands" },
  { href: "#pipeline", label: "Pipeline" },
  { href: "#rules", label: "Rules" },
  { href: "#install", label: "Install" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <a href="#main" className="font-mono text-base font-semibold">
          moosa-operator
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm border border-foreground/40 px-3 py-1.5 font-mono text-sm hover:bg-foreground hover:text-background"
        >
          GitHub
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
