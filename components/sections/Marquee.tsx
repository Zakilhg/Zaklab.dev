import { skills } from "@/content/skills";

// Decorative: the same skills are listed (and readable) in the Skills section.
const items = skills
  .filter((g) => ["Front end", "Back end", "Data"].includes(g.label))
  .flatMap((g) => g.items);

function Run() {
  return (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 sm:px-10">{item}</span>
          {/* The logo's caret, used as a separator. */}
          <span className="inline-block h-[0.36em] w-[0.14em] bg-accent" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-t border-border py-6 text-[clamp(2rem,5vw,4.5rem)] font-semibold tracking-[-0.03em] sm:py-8"
    >
      <div data-marquee className="marquee-track">
        <Run />
        <Run />
      </div>
    </div>
  );
}
