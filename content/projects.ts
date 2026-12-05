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
 * Copy an existing entry as a template, and lead the summary with the outcome.
 */
export const projects: Project[] = [
  // TODO(zak): add a cover screenshot (public/work/learning-platform/cover.webp, 1600×1000),
  // a link (live demo or repo) and one concrete result if you have one.
  {
    "slug": "learning-platform",
    "title": "Learning Platform",
    "summary": "A private course platform where learners run Python in the browser and get feedback after each exercise.",
    "role": "Personal project",
    "period": "2026",
    "stack": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Pyodide"
    ],
    "links": {},
    "problem": [
      "A programming lesson needs a way for learners to try an idea and see where it breaks. The platform brings the video, exercise and test results together in one place."
    ],
    "decisions": [
      {
        "title": "Run Python in the browser",
        "body": "Pyodide lets learners attempt an exercise without installing Python. Each test starts with a clean Python state so earlier attempts cannot affect the result."
      },
      {
        "title": "Grade the behavior an exercise asks for",
        "body": "Some exercises ask learners to print an answer. Others ask them to return a value. The grader checks each kind separately, ignoring trailing whitespace in printed output and key order in dictionaries."
      }
    ],
    "result": [
      "Learners can run a submission, see the expected and actual results for a visible test, and revise their code in the same lesson."
    ]
  },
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
