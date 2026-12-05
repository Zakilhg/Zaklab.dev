import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/work/ProjectCard";

/** Renders nothing until content/projects.ts has entries — no placeholder cards ship. */
export function Work({ index }: { index: string }) {
  if (projects.length === 0) return null;
  return (
    <Section
      id="work"
      index={index}
      title={
        <>
          Selected <span className="serif">work</span>
        </>
      }
      aside="Each project is written up as a short case study: the problem, the decisions, the result."
    >
      <ul className="grid gap-24">
        {projects.map((p, i) => (
          <li key={p.slug} data-reveal>
            <ProjectCard project={p} index={i} priority={false} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
