export type SkillGroup = { label: string; items: string[] };

/**
 * Only list what you can defend in an interview.
 * PostgreSQL and automated testing come from Line Check (PHPUnit + Vitest, run in CI).
 * TODO(zak): confirm TypeScript, Next.js and Tailwind CSS — your previous site used
 * them, but they are not on your resume yet. Add them to the resume or remove them here.
 */
export const skills: SkillGroup[] = [
  { label: "Front end", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { label: "Back end", items: ["PHP / Laravel", "Node.js", "Express", "REST APIs"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB", "Database design"] },
  { label: "Workflow", items: ["Git", "Automated testing", "Debugging", "Deployment", "Client requirements"] },
  { label: "IT", items: ["Technical support", "Cloud fundamentals", "Microsoft 365"] },
];

export const spokenLanguages = ["English", "Arabic", "French"];
