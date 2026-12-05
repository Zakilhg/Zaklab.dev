import type { ReactNode } from "react";

type Props = {
  id: string;
  /** Two-digit index shown before the title, e.g. "02". */
  index: string;
  title: ReactNode;
  /** Optional short line beside the title (right-aligned on desktop). */
  aside?: ReactNode;
  children: ReactNode;
};

/** Editorial section: small index, oversized title that reveals line by line, then content. */
export function Section({ id, index, title, aside, children }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-border">
      <div className="wrap py-20 sm:py-28 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <p className="label text-subtle" aria-hidden="true">
              ({index})
            </p>
            <h2
              id={headingId}
              data-split
              className="display mt-4 text-[clamp(3rem,9vw,8.5rem)]"
            >
              {title}
            </h2>
          </div>
          {aside && <div className="max-w-[38ch] text-lg leading-relaxed text-muted lg:pb-3">{aside}</div>}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
