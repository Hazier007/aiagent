import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-base font-semibold text-slate-900">aiagent.be</p>
          <p className="mt-2 text-sm text-slate-600">
            AI agents en automatisatie voor Belgische KMO&apos;s. Praktisch, schaalbaar en gericht op meetbare tijdswinst.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Snelle links</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/use-cases">Use cases</Link></li>
            <li><Link href="/comparison">Vergelijking</Link></li>
            <li><Link href="/trust">Trust & compliance</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Actie</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/scan">Boek een AI Agent Scan</Link></li>
            <li><Link href="/intake">Plan een intake</Link></li>
            <li><Link href="/contact">Bespreek jouw workflow</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
