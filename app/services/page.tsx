import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Services",
  description: "AI Agent Scan, implementatie, workflow automatisatie, support en training voor Belgische bedrijven."
};

const services = [
  ["AI Agent Scan", "Korte analyse van je huidige processen met concrete kansen, prioriteiten en implementatieroadmap."],
  ["AI agent implementatie", "Ontwerp en bouw van agents die taken opnemen zoals opvolging, classificatie en updates."],
  ["AI workflow automatisatie", "Automatiseer volledige ketens tussen mailbox, CRM, planning, offertes en rapportering."],
  ["AI support en optimalisatie", "Doorlopende opvolging met monitoring, kwaliteitscontrole en procesverbeteringen."],
  ["AI training voor bedrijven", "Praktische training voor teams zodat nieuwe workflows correct en veilig gebruikt worden."]
];

export default function ServicesPage() {
  return (
    <Section title="Services" intro="Praktische dienstverlening voor bedrijven die efficiënter willen werken met AI.">
      <div className="grid gap-4 md:grid-cols-2">
        {services.map(([title, copy]) => (
          <article key={title} className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{copy}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <CtaButton href="/scan">Boek een AI Agent Scan</CtaButton>
        <CtaButton href="/intake" variant="secondary">Plan een intake</CtaButton>
      </div>
    </Section>
  );
}
