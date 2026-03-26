import { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Blog",
  description: "Inzichten over AI agents, procesverbetering en implementatie in Belgische KMO's."
};

const posts = [
  {
    slug: "starten-met-ai-agent-scan",
    title: "Wanneer is een AI Agent Scan zinvol?",
    excerpt: "Een praktische checklist om te bepalen of je processen klaar zijn voor automatisatie."
  },
  {
    slug: "crm-updates-zonder-frictie",
    title: "CRM-updates zonder extra administratie",
    excerpt: "Hoe je team betere data krijgt zonder extra registratiewerk."
  }
];

export default function BlogPage() {
  return (
    <Section title="Blog" intro="Praktische artikels voor zaakvoerders en operationele teams.">
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
            <p className="mt-4 text-sm text-brand-700">Template klaar voor /blog/{post.slug}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">
        Bekijk ook onze <Link href="/use-cases" className="font-semibold text-brand-700">use cases</Link> voor praktische voorbeelden.
      </p>
    </Section>
  );
}
