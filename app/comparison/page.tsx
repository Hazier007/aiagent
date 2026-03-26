import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Vergelijking",
  description: "Verschil tussen ad-hoc AI tools en duurzame workflow automatisatie voor KMO's."
};

export default function ComparisonPage() {
  return (
    <Section title="Vergelijking" intro="Niet elke AI-aanpak levert hetzelfde resultaat. Dit is het verschil in de praktijk.">
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-900">
            <tr>
              <th className="p-4">Aanpak</th>
              <th className="p-4">Snel resultaat</th>
              <th className="p-4">Schaalbaar</th>
              <th className="p-4">Kwaliteitscontrole</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            <tr className="border-t border-slate-200"><td className="p-4">Losse AI prompts</td><td className="p-4">Ja</td><td className="p-4">Beperkt</td><td className="p-4">Manueel</td></tr>
            <tr className="border-t border-slate-200"><td className="p-4">Standaard automatisatie</td><td className="p-4">Gedeeltelijk</td><td className="p-4">Gemiddeld</td><td className="p-4">Afhankelijk van tool</td></tr>
            <tr className="border-t border-slate-200"><td className="p-4">AI agent architectuur</td><td className="p-4">Ja</td><td className="p-4">Hoog</td><td className="p-4">Ingebouwd</td></tr>
          </tbody>
        </table>
      </div>
      <div className="mt-8 flex gap-3">
        <CtaButton href="/scan">Boek een AI Agent Scan</CtaButton>
        <CtaButton href="/contact" variant="secondary">Plan een intake</CtaButton>
      </div>
    </Section>
  );
}
