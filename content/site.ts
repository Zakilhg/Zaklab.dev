/**
 * Site-wide identity and contact details.
 * Everything a recruiter needs in the first screen lives here.
 */
export const site = {
  name: "Zakaria Lahgaz",
  url: "https://zaklab.dev",
  // TODO(zak): confirm this is the title you want recruiters to see.
  role: "Full-Stack Web Developer",
  stackLine: "Laravel · React · Node.js · MongoDB",
  location: "Lorton, VA · Washington, DC area",
  // TODO(zak): confirm the roles and work setups you are open to.
  availability: "Open to full-stack & web developer roles · DC area or remote",
  // Hero copy. Keep it specific: what you build, with what, and the proof.
  intro:
    "I build web applications with Laravel and the MERN stack. Since 2022 I’ve delivered client projects as a freelancer on Upwork, owning each one from requirements through deployment.",
  now: "I’m currently in Year Up United’s IT track in Washington, DC, and looking for a team where I can ship production software and keep growing as an engineer.",
  description:
    "Zakaria Lahgaz is a full-stack web developer in the Washington, DC area building with Laravel, React, Node.js and MongoDB. Freelancing on Upwork since 2022.",
  email: "lahgazzakaria@gmail.com",
  contact: {
    heading: "Hiring for a developer role?",
    // TODO(zak): only keep "I usually reply within a day" if it's true.
    body: "Email is the fastest way to reach me. I usually reply within a day.",
  },
  resume: {
    href: "/Zakaria-Lahgaz-Resume.pdf",
    // TODO(zak): replace public/Zakaria-Lahgaz-Resume.pdf whenever your resume changes.
  },
  links: {
    github: "https://github.com/Zakilhg",
    linkedin: "https://www.linkedin.com/in/zakarialahgaz/",
    // TODO(zak): add your public Upwork profile URL (job success score + reviews are strong proof).
    upwork: "",
  },
  sourceCode: "https://github.com/Zakilhg/zaklab.dev",
} as const;

export type Site = typeof site;
