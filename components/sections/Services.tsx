import { services } from "@/content/services";
import { Section } from "@/components/ui/Section";

export function Services({ index }: { index: string }) {
  return (
    <Section
      id="services"
      index={index}
      title={
        <>
          What I <span className="serif">do</span>
        </>
      }
      aside="Full-stack web work, end to end: the interface, the server and the database behind it, and getting it live."
    >
      <ol className="grid border-t border-border md:grid-cols-3">
        {services.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            className="row-wipe flex flex-col border-b border-border py-10 md:border-b-0 md:px-8 md:first:pl-0 md:[&+li]:border-l md:[&+li]:border-border"
          >
            <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">{s.title}</h3>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted">{s.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2 md:mt-auto md:pt-8">
              {s.tools.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
