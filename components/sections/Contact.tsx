import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.contact.heading}</p>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">
        {site.contact.body}
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-8 inline-block break-all font-mono text-lg text-accent underline decoration-accent/40 underline-offset-[6px] transition-colors hover:decoration-accent sm:text-2xl"
      >
        {site.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={site.links.linkedin} icon="linkedin">
          LinkedIn
        </ButtonLink>
        <ButtonLink href={site.links.github} icon="github">
          GitHub
        </ButtonLink>
        {site.links.upwork && (
          <ButtonLink href={site.links.upwork} icon="arrow-up-right">
            Upwork
          </ButtonLink>
        )}
        <ButtonLink href={site.resume.href} icon="download">
          Résumé (PDF)
        </ButtonLink>
      </div>
    </Section>
  );
}
