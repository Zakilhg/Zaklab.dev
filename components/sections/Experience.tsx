import { education, experience } from "@/content/experience";
import { Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol data-timeline className="relative space-y-12 pl-8">
        <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />
        <span data-timeline-line aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent" />
        {experience.map((role) => (
          <li key={`${role.org}-${role.start}`} data-reveal className="relative">
            <span
              data-timeline-dot
              aria-hidden="true"
              className="absolute -left-8 top-1.5 size-[11px] rounded-full border-2 border-accent bg-accent transition-colors duration-300 data-[active=false]:border-border data-[active=false]:bg-bg"
            />
            <article>
              <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold">
                  {role.title} <span className="font-normal text-muted">· {role.org}</span>
                </h3>
                <p className="shrink-0 font-mono text-sm text-subtle">{role.period}</p>
              </header>
              <ul className="mt-4 space-y-2.5 text-muted">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent">
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 font-mono text-sm uppercase tracking-[0.14em] text-subtle">
        Education &amp; training
      </h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {education.map((e) => (
          <li key={e.title} data-reveal data-spotlight className="rounded-lg border border-border bg-surface p-5">
            <p className="font-semibold">{e.title}</p>
            <p className="mt-1 text-sm text-muted">{e.org}</p>
            {e.status && (
              <p className="mt-3 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent">
                {e.status}
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-muted">{e.detail}</p>
            {e.highlights?.length ? (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${e.title} coursework`}>
                {e.highlights.map((h) => (
                  <li key={h} className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
