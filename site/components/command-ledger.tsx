import { SectionHeading } from "@/components/section-heading";
import { commands } from "@/lib/content";

export function CommandLedger() {
  return (
    <section
      id="commands"
      aria-labelledby="commands-title"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24"
    >
      <SectionHeading id="commands-title" label="The seven" title="Seven commands. Each one stops and asks.">
        <p>What every command does, and exactly what it holds back until you approve it.</p>
      </SectionHeading>

      <ul className="flex flex-col border-t border-foreground/25">
        {commands.map((command) => (
          <li
            key={command.name}
            className="grid gap-x-8 gap-y-3 border-b border-foreground/25 py-6 md:grid-cols-12"
          >
            <div className="flex flex-col gap-1 md:col-span-4 lg:col-span-3">
              <h3 className="font-mono text-base font-semibold">{command.name}</h3>
              <p className="text-sm text-muted-foreground">{command.motto}</p>
            </div>
            <p className="md:col-span-8 lg:col-span-5">{command.does}</p>
            <div className="flex flex-col gap-1 md:col-span-8 md:col-start-5 lg:col-span-4 lg:col-start-auto">
              <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
                Waits for your yes
              </p>
              <p>{command.waits}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
