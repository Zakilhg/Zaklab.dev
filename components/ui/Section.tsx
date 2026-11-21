import type { ReactNode } from "react";

/** Editorial two-column section: heading on the left (sticky on desktop), content on the right. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-border">
      <div className="wrap grid gap-6 py-16 sm:py-20 md:grid-cols-[11rem_1fr] md:gap-12 lg:py-24">
        <h2
          id={headingId}
          className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-subtle md:sticky md:top-24 md:self-start"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
