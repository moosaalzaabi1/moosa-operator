import { REPO_URL, contact, related } from "@/lib/content";

const linkClass = "font-mono text-sm underline underline-offset-4 hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <nav aria-labelledby="related-title" className="flex flex-col gap-3">
            <h2 id="related-title" className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Related
            </h2>
            <ul className="flex flex-col gap-2">
              {related.map((item) => (
                <li key={item.name} className="flex flex-wrap items-baseline gap-x-3">
                  <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {item.name}
                  </a>
                  <span className="text-sm text-muted-foreground">{item.note}</span>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">Contact</h2>
            <ul className="flex flex-col gap-2">
              {contact.map((item) => (
                <li key={item.label} className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <a
                    href={item.href}
                    className={`${linkClass} break-all`}
                    {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            moosa-operator by Moosa Alzaabi. MIT licensed.{" "}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-primary">
              Source on GitHub
            </a>
          </p>
          <p>Not financial advice. You can lose money.</p>
        </div>
      </div>
    </footer>
  );
}
