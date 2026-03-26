import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Use cases",
  description: "Voorbeelden van AI agents en automatisatie voor leadopvolging, administratie en klantcommunicatie."
};

const useCases = [
  ["Leadopvolging", "Nieuwe leads uit formulieren of e-mail automatisch registreren, prioriteren en toewijzen."],
  ["Offerte-opvolging", "Automatische herinneringen en statusupdates zodat offertes minder vaak stilvallen."],
  ["Klantvragen", "Inkomende vragen classificeren en voorbereiden met de juiste context voor je team."],
  ["CRM-hygiëne", "Contacten, notities en acties automatisch up-to-date houden."],
  ["Administratieve taken", "Repetitieve handelingen verwerken zonder extra manueel werk."],
  ["Interne workflows", "Taken tussen teams laten doorstromen op basis van duidelijke triggers en regels."]
];

export default function UseCasesPage() {
  return (
    <Section title="Use cases" intro="Concreet inzetbare workflows voor dienstverlenende bedrijven.">
      <div className="grid gap-4 md:grid-cols-2">
        {useCases.map(([title, copy]) => (
          <article key={title} className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{copy}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex gap-3">
        <CtaButton href="/services">Bekijk services</CtaButton>
        <CtaButton href="/workflow" variant="secondary">Bespreek jouw workflow</CtaButton>
      </div>
    </Section>
  );
}
