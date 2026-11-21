import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[11rem_1fr] md:gap-12">
      <h2 className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-subtle">{title}</h2>
      <div className="max-w-[64ch] space-y-4 text-lg leading-relaxed">{children}</div>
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
    <article className="wrap pb-20 pt-10 sm:pt-14">
      <ButtonLink href="/#work" variant="ghost" size="sm" icon="arrow-left" className="-ml-3">
        All work
      </ButtonLink>

      <header className="mt-8">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-8 grid gap-4 font-mono text-sm sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.term}>
              <dt className="text-xs uppercase tracking-[0.12em] text-subtle">{m.term}</dt>
              <dd className="mt-1">{m.value}</dd>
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
          className="mt-12 w-full rounded-lg border border-border"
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
                <h3 className="font-semibold">{d.title}</h3>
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
                className="w-full rounded-lg border border-border"
              />
            ))}
          </Block>
        ) : null}
      </div>
    </article>
  );
}
