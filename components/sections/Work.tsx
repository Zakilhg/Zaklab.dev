import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/work/ProjectCard";

/** Renders nothing until content/projects.ts has entries — no placeholder cards ship. */
export function Work() {
  if (projects.length === 0) return null;
  return (
    <Section id="work" title="Selected work">
      <ul className="grid gap-6">
        {projects.map((p, i) => (
          <li key={p.slug} data-reveal>
            <ProjectCard project={p} priority={i === 0} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
