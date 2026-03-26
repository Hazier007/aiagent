import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Workflow bespreken",
  description: "Bespreek jouw workflow en ontdek waar AI agents en automatisatie direct waarde leveren."
};

export default function WorkflowPage() {
  return (
    <Section title="Bespreek jouw workflow" intro="Stuur je huidige proces door en we geven aan waar automatisatie het meeste oplevert.">
      <div className="rounded-lg border border-slate-200 p-6">
        <p className="text-sm text-slate-600">We focussen op leadopvolging, klantvragen, offertes en interne administratie.</p>
        <div className="mt-6 flex gap-3">
          <CtaButton href="/contact">Plan een intake</CtaButton>
          <CtaButton href="/scan" variant="secondary">Boek een AI Agent Scan</CtaButton>
        </div>
      </div>
    </Section>
  );
}
