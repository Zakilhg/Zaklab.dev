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

export const projects: Project[] = [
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
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
