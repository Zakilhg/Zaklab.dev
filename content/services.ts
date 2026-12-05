export type Service = { title: string; body: string; tools: string[] };

/**
 * "What I do": three things a hiring manager can map to a job description.
 * Written from your resume. TODO(zak): reword anything you wouldn't say in an interview.
 */
export const services: Service[] = [
  {
    title: "Front end",
    body: "Responsive interfaces in React and plain HTML, CSS and JavaScript, from a design file or a client’s rough sketch.",
    tools: ["React", "JavaScript", "HTML & CSS", "Tailwind CSS"],
  },
  {
    title: "Back end & data",
    body: "Laravel and Node.js/Express back ends with REST APIs, backed by MongoDB or a relational database.",
    tools: ["Laravel", "Node.js", "Express", "MongoDB", "SQL"],
  },
  {
    title: "Brief to deploy",
    body: "Turning a client’s requirements into a working product, shipping it and maintaining it after launch. It’s how I’ve worked with freelance clients since 2022.",
    tools: ["Requirements", "Git", "Deployment", "Maintenance"],
  },
];
