import Link from "next/link";
import { siteConfig } from "@/content/site";
import { CtaButton } from "@/components/cta-button";

export function Header() {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold text-slate-900">
          aiagent.be
        </Link>
        <nav aria-label="Hoofdnavigatie" className="hidden gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 hover:text-brand-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <CtaButton href="/scan">Boek een AI Agent Scan</CtaButton>
        </div>
      </div>
    </header>
  );
}
