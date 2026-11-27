import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

/** Whole card is one link target (the title); the stretched ::after keeps it a single tab stop. */
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article data-spotlight className="group relative overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-subtle">
      {project.cover && (
        <Image
          src={project.cover.src}
          alt=""
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 1024px) 50rem, 100vw"
          priority={priority}
          className="aspect-[16/10] w-full border-b border-border object-cover"
        />
      )}
      <div className="p-5 sm:p-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
          {project.role} · {project.period}
        </p>
        <h3 className="mt-2 text-xl font-semibold">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-4 font-mono text-sm text-subtle">{project.stack.join(" · ")}</p>
        <p className="mt-4 text-sm font-semibold text-accent" aria-hidden="true">
          Read case study →
        </p>
      </div>
    </article>
  );
}
