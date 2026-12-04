import { CommandLedger } from "@/components/command-ledger";
import { HardRules } from "@/components/hard-rules";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Pipeline } from "@/components/pipeline";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <CommandLedger />
        <Pipeline />
        <HardRules />
        <Install />
      </main>
      <SiteFooter />
    </>
  );
}
