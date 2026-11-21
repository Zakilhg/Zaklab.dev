export type Role = {
  title: string;
  org: string;
  /** Free text, e.g. "2022 – Present". */
  period: string;
  /** ISO-ish start used for structured data and sorting. */
  start: string;
  location?: string;
  highlights: string[];
};

/**
 * Newest first. Lead every highlight with an outcome where you can.
 * TODO(zak): for the freelance role, add 1–2 named client projects with a result
 * (e.g. "Built a Laravel booking system for a dental clinic; replaced phone bookings").
 */
export const experience: Role[] = [
  {
    title: "Freelance Full-Stack Web Developer",
    org: "Upwork",
    period: "2022 – Present",
    start: "2022",
    location: "Remote",
    highlights: [
      "Build and maintain client web applications with Laravel (PHP) and the MERN stack (MongoDB, Express, React, Node.js).",
      "Own the full project lifecycle on my own: gathering requirements, building the front end and back end, and deploying.",
      "Maintained a consistent client base while balancing other work and my studies.",
    ],
  },
  {
    title: "Manager",
    org: "McDonald’s",
    period: "2023 – 2025",
    start: "2023",
    highlights: [
      "Ran daily operations and supervised crew in a high-volume restaurant.",
      "Coordinated the team through peak hours while keeping service standards consistent.",
    ],
  },
];

export type Credential = {
  title: string;
  org: string;
  detail: string;
  status?: string;
  /** Short list of what the program covered. */
  highlights?: string[];
};

export const education: Credential[] = [
  {
    title: "Associate Degree, Digital Development",
    org: "OFPPT · Morocco",
    // TODO(zak): confirm the modules below match your program, and add your graduation year
    // plus your end-of-studies project or internship (one line on what you built is ideal).
    detail:
      "Two-year Technicien Spécialisé program at OFPPT, Morocco’s national vocational training office, covering front-end, back-end and database development.",
    highlights: [
      "Programming fundamentals & algorithms",
      "HTML, CSS & JavaScript",
      "SQL & relational database design",
      "PHP & Laravel",
      "React, Node.js, Express & MongoDB",
      "Git, agile teamwork & project delivery",
    ],
  },
  {
    title: "IT Track",
    org: "Year Up United · Washington, DC",
    status: "In progress",
    detail: "Hands-on IT training alongside professional development.",
    highlights: [
      "Technical support",
      "Cloud computing",
      "File & systems management",
      "AI fundamentals",
      "Workplace communication",
    ],
  },
];
