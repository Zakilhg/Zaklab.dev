export type Image = {
  /** Path under /public, e.g. "/work/my-app/cover.webp". Prefer .webp or .avif. */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  /** URL segment: /work/<slug> */
  slug: string;
  title: string;
  /** One line, outcome first. Shown on the card and as the meta description. */
  summary: string;
  role: string;
  period: string;
  stack: string[];
  links: { live?: string; code?: string };
  cover?: Image;
  /** Case study body. Each entry is a paragraph. */
  problem: string[];
  decisions: { title: string; body: string }[];
  result: string[];
  /** Optional: what you'd change next time. Shows judgement. */
  learned?: string[];
  gallery?: Image[];
};

/**
 * Featured case studies, best first. 2–3 strong ones beat 6 weak ones.
 * The "Selected work" section and /work/* pages only appear once this has entries.
 *
 * TODO(zak): add your first project. Copy this shape:
 *
 * {
 *   slug: "clinic-booking",
 *   title: "Clinic Booking",
 *   summary: "Online booking for a 3-dentist clinic — replaced phone scheduling for 80% of appointments.",
 *   role: "Solo developer (freelance)",
 *   period: "2024",
 *   stack: ["Laravel", "MySQL", "Tailwind CSS"],
 *   links: { live: "https://…", code: "https://github.com/Zakilhg/…" },
 *   cover: { src: "/work/clinic-booking/cover.webp", alt: "Booking calendar showing open slots", width: 1600, height: 1000 },
 *   problem: ["…"],
 *   decisions: [{ title: "Server-rendered Blade over a SPA", body: "…tradeoff…" }],
 *   result: ["…metric…"],
 *   learned: ["…"],
 * }
 */
export const projects: Project[] = [];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
