import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  label: string;
  title: string;
  children?: ReactNode;
  inverted?: boolean;
};

export function SectionHeading({ id, label, title, children, inverted = false }: SectionHeadingProps) {
  const quiet = inverted ? "text-background/75" : "text-muted-foreground";
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className={`font-mono text-sm uppercase tracking-widest ${quiet}`}>{label}</p>
      <h2 id={id} className="text-balance font-mono text-2xl font-semibold leading-snug md:text-3xl">
        {title}
      </h2>
      {children ? <div className={`text-pretty text-lg ${quiet}`}>{children}</div> : null}
    </div>
  );
}
