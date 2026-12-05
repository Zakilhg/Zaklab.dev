import { skills, spokenLanguages } from "@/content/skills";
import { Section } from "@/components/ui/Section";

export function Skills({ index }: { index: string }) {
  const groups = [...skills, { label: "Languages", items: spokenLanguages }];
  return (
    <Section
      id="skills"
      index={index}
      title={
        <>
          My <span className="serif">toolkit</span>
        </>
      }
      aside="What I build with day to day, and what I can talk through in an interview."
    >
      <dl className="grid gap-x-10 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label} data-reveal className="border-b border-border py-8">
            <dt className="label text-accent">{group.label}</dt>
            <dd className="mt-5">
              <ul className="space-y-1.5 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
