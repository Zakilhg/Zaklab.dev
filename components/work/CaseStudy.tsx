import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section data-reveal className="grid gap-6 border-t border-border py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <h2 className="label pt-2 text-accent md:col-span-3">{title}</h2>
      <div className="max-w-[64ch] space-y-4 text-lg leading-relaxed md:col-span-9 lg:col-span-7">{children}</div>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const meta = [
    { term: "Role", value: project.role },
    { term: "When", value: project.period },
    { term: "Stack", value: project.stack.join(" · ") },
  ];

  return (
    <article className="wrap pb-24 pt-10 sm:pt-14">
      <ButtonLink href="/#work" variant="ghost" size="sm" icon="arrow-left" className="-ml-3">
        All work
      </ButtonLink>

      <header className="mt-8">
        <p className="label text-accent">Case study</p>
        <h1 className="display mt-6 text-[clamp(3.5rem,12vw,10rem)]">{project.title}</h1>
        <p className="mt-8 max-w-[48ch] text-xl leading-relaxed sm:text-2xl sm:leading-snug">{project.summary}</p>

        <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.term}>
              <dt className="label text-subtle">{m.term}</dt>
              <dd className="mt-2 text-lg">{m.value}</dd>
            </div>
          ))}
        </dl>

        {(project.links.live || project.links.code) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.live && (
              <ButtonLink href={project.links.live} variant="primary" icon="arrow-up-right">
                Live site
              </ButtonLink>
            )}
            {project.links.code && (
              <ButtonLink href={project.links.code} icon="github">
                Source code
              </ButtonLink>
            )}
          </div>
        )}
      </header>

      {project.cover && (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 1088px) 64rem, 100vw"
          priority
          className="mt-14 w-full rounded-2xl border border-border"
        />
      )}

      <div className="mt-12">
        <Block title="The problem">
          {project.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Block>
        <Block title="Key decisions">
          <ul className="space-y-6">
            {project.decisions.map((d) => (
              <li key={d.title}>
                <h3 className="text-xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-1 text-muted">{d.body}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Result">
          {project.result.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Block>
        {project.learned?.length ? (
          <Block title="Next time">
            {project.learned.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>
        ) : null}
        {project.gallery?.length ? (
          <Block title="Screens">
            {project.gallery.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1088px) 46rem, 100vw"
                className="w-full rounded-2xl border border-border"
              />
            ))}
          </Block>
        ) : null}
      </div>
    </article>
  );
}
