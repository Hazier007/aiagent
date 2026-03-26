import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "AI Agent Scan",
  description: "Boek een AI Agent Scan en krijg inzicht in quick wins, risico's en prioriteiten."
};

export default function ScanPage() {
  return (
    <Section title="Boek een AI Agent Scan" intro="In 1 sessie brengen we kansen, prioriteiten en concrete vervolgstappen in kaart.">
      <div className="rounded-lg border border-slate-200 p-6">
        <p className="text-sm text-slate-600">Typische output: procesoverzicht, quick wins, implementatievolgorde en governance-aanpak.</p>
        <div className="mt-6 flex gap-3">
          <CtaButton href="/contact">Plan een intake</CtaButton>
          <CtaButton href="/use-cases" variant="secondary">Bekijk use cases</CtaButton>
        </div>
      </div>
    </Section>
  );
}
