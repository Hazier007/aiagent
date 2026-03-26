import Link from "next/link";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

const pillars = [
  "Leadopvolging zonder manueel kopieerwerk",
  "E-mails automatisch classificeren en toewijzen",
  "Offerte-opvolging met herinneringen op tijd",
  "Klantvragen sneller verwerken met context",
  "CRM-updates vanuit bestaande tools",
  "Interne workflows stroomlijnen"
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Voor Belgische KMO&apos;s</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
            AI agents en automatisatie voor Belgische KMO&apos;s
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Wij bouwen praktische AI-oplossingen die repetitief werk verminderen en opvolging versnellen. Geen hype, wel heldere
            processen en meetbaar resultaat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton href="/scan">Boek een AI Agent Scan</CtaButton>
            <CtaButton href="/use-cases" variant="secondary">Bekijk use cases</CtaButton>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-lg font-semibold text-slate-900">Waar we meestal starten</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {pillars.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <Link href="/workflow" className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:text-brand-500">
            Bespreek jouw workflow →
          </Link>
        </div>
      </section>

      <Section
        title="Onze aanpak"
        intro="Van eerste scan tot implementatie en begeleiding. Zo blijft automatisatie beheersbaar voor je team."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["1. Analyse", "We brengen processen en knelpunten in kaart met focus op impact en haalbaarheid."],
            ["2. Implementatie", "We bouwen AI agents en koppelingen met je bestaande tools en workflows."],
            ["3. Optimalisatie", "We volgen prestaties op, sturen bij en trainen je team voor duurzaam gebruik."]
          ].map(([title, copy]) => (
            <article key={title} className="rounded-lg border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
