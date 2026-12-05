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
export const projects: Project[] = [
  // TODO(zak): this site was built with an AI pair programmer, and the role line says so.
  // Keep it only if you can walk an interviewer through every decision below (read the code first).
  // Move it below your first real client project once you add one.
  {
    slug: "zaklab-dev",
    title: "zaklab.dev",
    summary:
      "My portfolio, rebuilt as a fully static Next.js site that scores 100 for accessibility, best practices and SEO in Lighthouse, with zero axe-core violations.",
    role: "Solo · built with AI pair programming",
    period: "2026",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    links: { live: "https://zaklab.dev", code: "https://github.com/Zakilhg/zaklab.dev" },
    cover: {
      src: "/work/zaklab-dev/cover.webp",
      alt: "The zaklab.dev home page: the name Zakaria Lahgaz set in very large type above a short introduction and résumé buttons",
      width: 1600,
      height: 1000,
    },
    problem: [
      "The previous version of this site wouldn’t build without a contact-form API key, and it shipped animation and icon libraries it barely used.",
      "I wanted a page a recruiter can scan in under a minute that still works on a slow phone, with only a keyboard, or with a screen reader, and that I can update without touching components.",
    ],
    decisions: [
      {
        title: "Static by default",
        body: "Every page, including case studies and their social share images, is rendered to HTML at build time. There is no server or database to keep running, and no API key that can expire and take the site down.",
      },
      {
        title: "Content in typed data files",
        body: "All copy lives in content/*.ts. Adding a project means adding one object; its page, share image, nav link and sitemap entry are generated from it.",
      },
      {
        title: "Motion as an enhancement, not a requirement",
        body: "GSAP and its scroll plugins load only once the browser is idle. Only content below the fold is ever hidden, nothing moves for people who turn on reduced motion, and with JavaScript off every word is still on the page.",
      },
      {
        title: "Accessibility tested, not assumed",
        body: "Every colour pair passes WCAG AA contrast in both themes. Pages are checked with axe-core in light and dark mode at phone and desktop widths, and the mobile menu is a native <dialog>, so the browser handles focus and the Esc key.",
      },
    ],
    // Measured with Lighthouse 12 and axe-core 4 against a production build (December 2026).
    result: [
      "Lighthouse performance is 100 on desktop and 93–98 on its throttled mobile profile, with zero layout shift. Accessibility, best practices and SEO all score 100.",
      "axe-core reports zero WCAG 2.2 AA violations in light and dark mode at phone and desktop widths. Updating the site means editing a data file, and Vercel redeploys on every push to main.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
