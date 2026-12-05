import { education, experience } from "@/content/experience";
import { Section } from "@/components/ui/Section";

export function Experience({ index }: { index: string }) {
  return (
    <Section
      id="experience"
      index={index}
      title={
        <>
          Where I’ve <span className="serif">worked</span>
        </>
      }
      aside="Freelancing since 2022, owning client projects from requirements to deployment."
    >
      <ol className="border-t border-border">
        {experience.map((role) => (
          <li
            key={`${role.org}-${role.start}`}
            data-reveal
            className="row-wipe grid gap-4 border-b border-border py-10 md:grid-cols-12 md:gap-8 md:py-12"
          >
            <p className="label pt-2 text-subtle md:col-span-3">{role.period}</p>
            <article className="md:col-span-9 lg:col-span-7">
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{role.title}</h3>
              <p className="mt-2 text-lg text-muted">
                {role.org}
                {role.location && <span className="text-subtle"> · {role.location}</span>}
              </p>
              <ul className="mt-6 space-y-3 text-lg leading-relaxed">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-accent">
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <h3 className="label mt-24 text-subtle">Education &amp; training</h3>
      <ul className="mt-8 grid gap-5 lg:grid-cols-2">
        {education.map((e) => (
          <li
            key={e.title}
            data-reveal
            data-spotlight
            className="flex flex-col rounded-2xl border border-border bg-surface p-7 sm:p-9"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="label text-subtle">{e.org}</p>
              {e.status && (
                <p className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">{e.status}</p>
              )}
            </div>
            <p className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">{e.title}</p>
            <p className="mt-4 leading-relaxed text-muted">{e.detail}</p>
            {e.highlights?.length ? (
              <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${e.title} coursework`}>
                {e.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-border px-3 py-1 text-sm text-muted">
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
