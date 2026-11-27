import { skills } from "@/content/skills";
import { Section } from "@/components/ui/Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-border border-y border-border">
        {skills.map((group) => (
          <div key={group.label} data-reveal className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-mono text-sm text-subtle">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-1 gap-y-1">
                {group.items.map((item, i) => (
                  <li key={item}>
                    {item}
                    {i < group.items.length - 1 && <span className="px-1.5 text-subtle" aria-hidden="true">·</span>}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
