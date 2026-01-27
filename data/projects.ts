export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Pulse Analytics",
    description:
      "Dashboard for tracking product KPIs with real-time filtering, saved views, and collaborative notes.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Node"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/pulse-analytics",
  },
  {
    title: "Civic Compass",
    description:
      "Location-based resource hub with map overlays, search, and curated collections.",
    tags: ["React", "TypeScript", "MongoDB"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/civic-compass",
  },
  {
    title: "Studio Queue",
    description:
      "Booking platform for creative studios with automated reminders and payment tracking.",
    tags: ["Next.js", "Tailwind", "MongoDB"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/studio-queue",
  },
];
