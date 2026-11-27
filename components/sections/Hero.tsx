import { site } from "@/content/site";
import { spokenLanguages } from "@/content/skills";
import { ButtonLink } from "@/components/ui/ButtonLink";

const facts = [
  { term: "Stack", value: site.stackLine },
  { term: "Shipping since", value: "2022 · freelance" },
  { term: "Based in", value: site.location },
  { term: "Training", value: "Year Up United · IT track" },
  { term: "Languages", value: spokenLanguages.join(" · ") },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="wrap grid gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-16 lg:pb-24 lg:pt-28"
    >
      <div>
        <p className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-1 text-sm text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </p>

        <h1 id="hero-heading" className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {site.name}
          <span className="caret" aria-hidden="true" />
        </h1>
        <p className="mt-3 text-xl text-muted sm:text-2xl">{site.role}</p>

        <p className="mt-8 max-w-[60ch] text-lg leading-relaxed">{site.intro}</p>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{site.now}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={site.resume.href} variant="primary" icon="download">
            Download résumé
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} icon="mail">
            Email me
          </ButtonLink>
          <ButtonLink href={site.links.linkedin} variant="ghost" icon="linkedin">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={site.links.github} variant="ghost" icon="github">
            GitHub
          </ButtonLink>
        </div>
      </div>

      <dl data-spotlight className="rounded-lg border border-border bg-surface p-5 font-mono text-sm">
        {facts.map((f) => (
          <div
            key={f.term}
            className="flex flex-col gap-0.5 border-b border-border py-3 first:pt-0 last:border-0 last:pb-0"
          >
            <dt className="text-xs uppercase tracking-[0.12em] text-subtle">{f.term}</dt>
            <dd className="text-fg">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
