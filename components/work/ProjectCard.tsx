import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Icon } from "@/components/ui/Icon";

/** Whole card is one link target (the title); the stretched ::after keeps it a single tab stop. */
export function ProjectCard({ project, index, priority = false }: { project: Project; index: number; priority?: boolean }) {
  return (
    <article className="group relative">
      {!project.cover && (
        // No screenshot yet: a typographic panel instead of a fake image.
        <div
          aria-hidden="true"
          data-spotlight
          className="flex min-h-64 flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:aspect-[16/7] sm:p-10"
        >
          <p className="label text-accent">{project.role}</p>
          <p className="display text-[clamp(2.75rem,9vw,8rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
            {project.title}
          </p>
          <p className="hidden flex-wrap gap-2 sm:flex">
            {project.stack.map((t) => (
              <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                {t}
              </span>
            ))}
          </p>
        </div>
      )}
      {project.cover && (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <Image
            src={project.cover.src}
            alt=""
            width={project.cover.width}
            height={project.cover.height}
            sizes="(min-width: 90rem) 84rem, 100vw"
            priority={priority}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.025]"
          />
        </div>
      )}
      <div className="mt-8 grid gap-4 md:grid-cols-12 md:gap-8">
        <p className="label pt-2 text-subtle md:col-span-3">
          {String(index + 1).padStart(2, "0")} · {project.period}
        </p>
        <div className="md:col-span-6">
          <h3 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
        </div>
        <div className="md:col-span-3 md:text-right">
          <p className="font-mono text-sm text-subtle">{project.stack.join(" · ")}</p>
          <p className="mt-4 inline-flex items-center gap-2 font-semibold text-accent" aria-hidden="true">
            Read case study
            <Icon name="arrow-right" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </p>
        </div>
      </div>
    </article>
  );
}
