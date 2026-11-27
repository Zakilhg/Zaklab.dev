import { about } from "@/content/about";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
        {about.map((p) => (
          <p key={p} data-reveal>
            {p}
          </p>
        ))}
      </div>
    </Section>
  );
}
