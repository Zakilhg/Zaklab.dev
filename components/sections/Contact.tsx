import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmail } from "./CopyEmail";

export function Contact({ index }: { index: string }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-border">
      <div className="wrap py-20 sm:py-28 lg:py-36">
        <p className="label text-subtle" aria-hidden="true">
          ({index})
        </p>
        <p className="label mt-4 text-accent">{site.contact.heading}</p>
        <h2 id="contact-heading" data-split className="display mt-6 text-[clamp(3.5rem,13vw,12rem)]">
          Let’s <span className="serif">talk</span>
        </h2>

        <div className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <a
              href={`mailto:${site.email}`}
              className="draw-underline break-all text-[clamp(1.5rem,4vw,3.25rem)] font-semibold tracking-[-0.03em] text-accent"
            >
              {site.email}
            </a>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">{site.contact.body}</p>
            <div className="mt-6">
              <CopyEmail email={site.email} />
            </div>
          </div>

          <ul data-reveal className="border-t border-border lg:col-span-4 lg:col-start-9">
            {[
              { href: site.links.linkedin, label: "LinkedIn" },
              { href: site.links.github, label: "GitHub" },
              ...(site.links.upwork ? [{ href: site.links.upwork, label: "Upwork" }] : []),
            ].map((l) => (
              <li key={l.label} className="border-b border-border">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row-wipe group flex min-h-16 items-center justify-between px-1 text-2xl font-semibold tracking-tight"
                >
                  {l.label}
                  <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li className="pt-6">
              <ButtonLink href={site.resume.href} variant="primary" icon="download" magnetic>
                Résumé (PDF)
              </ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
