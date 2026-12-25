import type { ReactNode } from "react";

export const LEGAL_EMAIL = "fastappliancesrepair4u@gmail.com";
export const LEGAL_ADDRESS = "Suite 203 Crown House, North Circular Road, London, NW10 7NP";
export const LEGAL_LINK =
  "text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink";

// One titled block on a legal page: heading on the left, text on the right.
export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border py-8 lg:grid lg:grid-cols-[1fr_2.2fr] lg:gap-12 lg:py-10">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-3 lg:mt-0.5 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

// The main points in plain words, at the top of a legal page.
export function LegalSummary({ points }: { points: string[] }) {
  return (
    <section className="mb-12 rounded-xl bg-primary p-6 text-white sm:p-8 lg:mb-14">
      <h2 className="display text-3xl sm:text-4xl">The short version</h2>
      <ul className="mt-5 grid gap-x-10 text-lg sm:grid-cols-2">
        {points.map((t) => (
          <li key={t} className="border-t border-white/20 py-3.5 font-semibold">{t}</li>
        ))}
      </ul>
    </section>
  );
}
