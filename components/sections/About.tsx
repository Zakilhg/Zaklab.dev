import { about, statement } from "@/content/about";
import { site } from "@/content/site";
import { spokenLanguages } from "@/content/skills";
import { Section } from "@/components/ui/Section";

const facts = [
  { term: "Based in", value: site.location },
  { term: "Shipping since", value: "2022 · freelance" },
  { term: "Training", value: "Year Up United · IT track" },
  { term: "Languages", value: spokenLanguages.join(" · ") },
];

export function About({ index }: { index: string }) {
  return (
    <Section
      id="about"
      index={index}
      title={
        <>
          About <span className="serif">me</span>
        </>
      }
    >
      <p data-split className="max-w-[24ch] text-[clamp(1.75rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
        {statement}
      </p>

      <div className="mt-16 grid gap-12 border-t border-border pt-10 lg:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
          {about.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
        <dl data-reveal className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="label text-subtle">{f.term}</dt>
              <dd className="mt-1.5 text-lg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
