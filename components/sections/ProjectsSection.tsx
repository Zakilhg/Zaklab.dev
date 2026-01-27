"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import FilterChips from "@/components/sections/FilterChips";
import ProjectCard from "@/components/sections/ProjectCard";

export default function ProjectsSection() {
  const [activeTag, setActiveTag] = useState("All");
  const reduceMotion = useReducedMotion();

  const tags = useMemo(() => {
    const allTags = new Set<string>();
    projects.forEach((project) => project.tags.forEach((tag) => allTags.add(tag)));
    return ["All", ...Array.from(allTags)];
  }, []);

  const filteredProjects =
    activeTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">
          Projects
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Curated case studies and prototypes. Filter by a tag to explore.
        </p>
      </div>
      <FilterChips tags={tags} activeTag={activeTag} onChange={setActiveTag} />
      <div className="grid gap-4 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.title}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
