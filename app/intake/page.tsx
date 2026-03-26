import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Intake plannen",
  description: "Plan een intake om jouw huidige workflow, doelen en prioriteiten te bespreken."
};

export default function IntakePage() {
  return (
    <Section title="Plan een intake" intro="We bespreken je huidige processen en bepalen samen de slimste start.">
      <div className="rounded-lg border border-slate-200 p-6">
        <p className="text-sm text-slate-600">Duur: 30 minuten. Focus op concrete processen en zakelijke impact.</p>
        <div className="mt-6 flex gap-3">
          <CtaButton href="/contact">Bespreek jouw workflow</CtaButton>
          <CtaButton href="/services" variant="secondary">Bekijk services</CtaButton>
        </div>
      </div>
    </Section>
  );
}
