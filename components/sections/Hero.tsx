import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

const [first, last] = site.name.split(" ");

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="wrap overflow-x-clip pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-12">
      <div className="fade-up flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-3 pr-4 text-sm text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </p>
        <p className="label text-subtle">{site.location}</p>
      </div>

      <h1 id="hero-heading" className="display mt-10 text-[clamp(4.5rem,26vw,15rem)] sm:mt-12 lg:text-[clamp(4.5rem,19vw,15rem)]">
        <span className="line-mask rise">
          <span>{first}</span>
        </span>
        <span className="line-mask rise">
          <span className="lg:pl-[22%]">
            {last}
            <span className="caret" aria-hidden="true" />
          </span>
        </span>
      </h1>

      <div className="fade-up mt-10 grid gap-8 border-t border-border pt-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
        <p className="label text-accent lg:col-span-3">{site.role}</p>

        <div className="lg:col-span-5">
          <p className="text-xl leading-relaxed sm:text-2xl sm:leading-snug">{site.intro}</p>
          <p className="mt-5 max-w-[60ch] leading-relaxed text-muted">{site.now}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:flex-col lg:items-end">
          <ButtonLink href={site.resume.href} variant="primary" icon="download" magnetic>
            Download résumé
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} icon="mail" magnetic>
            Email me
          </ButtonLink>
          <div className="flex gap-1 lg:-mr-3">
            <ButtonLink href={site.links.linkedin} variant="ghost" icon="linkedin">
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.links.github} variant="ghost" icon="github">
              GitHub
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
