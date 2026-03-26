import { Metadata } from "next";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Plan een intake en bespreek hoe AI agents en workflow automatisatie passen binnen jouw bedrijf."
};

export default function ContactPage() {
  return (
    <Section title="Contact" intro="Vertel kort waar je nu tijd verliest. Wij tonen waar automatisatie snel waarde kan leveren.">
      <div className="grid gap-6 md:grid-cols-2">
        <form className="space-y-4 rounded-lg border border-slate-200 p-6" aria-label="Contactformulier">
          <div>
            <label htmlFor="naam" className="block text-sm font-medium text-slate-700">Naam</label>
            <input id="naam" name="naam" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Werk e-mail</label>
            <input id="email" name="email" type="email" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" required />
          </div>
          <div>
            <label htmlFor="vraag" className="block text-sm font-medium text-slate-700">Vraag</label>
            <textarea id="vraag" name="vraag" rows={4} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" required />
          </div>
          <button type="submit" className="rounded-md bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
            Verstuur
          </button>
        </form>
        <aside className="rounded-lg border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Direct starten?</h2>
          <p className="mt-2 text-sm text-slate-600">Kies de ingang die past bij je timing en maturiteit.</p>
          <div className="mt-6 flex flex-col gap-3">
            <CtaButton href="/scan">Boek een AI Agent Scan</CtaButton>
            <CtaButton href="/intake" variant="secondary">Plan een intake</CtaButton>
          </div>
        </aside>
      </div>
    </Section>
  );
}
