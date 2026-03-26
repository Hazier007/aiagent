import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Trust & compliance",
  description: "Transparante aanpak rond data, toegangen, logging en governance voor AI workflow automatisatie."
};

export default function TrustPage() {
  return (
    <Section
      title="Trust & compliance"
      intro="Veilig en verantwoord werken met AI is geen extraatje. Het is de basis voor elke implementatie."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["Dataminimalisatie", "We gebruiken enkel data die nodig is voor de afgesproken workflow."],
          ["Toegangsbeheer", "Rollen en rechten worden afgestemd op bestaande interne afspraken."],
          ["Logging", "Belangrijke acties worden gelogd zodat opvolging en audit mogelijk blijven."],
          ["Mens in de lus", "Voor kritische beslissingen blijft menselijke controle voorzien."]
        ].map(([title, copy]) => (
          <article key={title} className="rounded-lg border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{copy}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex gap-3">
        <CtaButton href="/contact">Bespreek jouw workflow</CtaButton>
        <CtaButton href="/scan" variant="secondary">Boek een AI Agent Scan</CtaButton>
      </div>
    </Section>
  );
}
