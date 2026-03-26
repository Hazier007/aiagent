import { ReactNode } from "react";

type SectionProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

export function Section({ title, intro, children }: SectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
      {intro && <p className="mt-3 max-w-3xl text-slate-600">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
