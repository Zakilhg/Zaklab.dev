"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TabId } from "@/components/ide/IDELayout";

type HomeSectionProps = {
  onNavigate: (tab: TabId) => void;
};

const techStack = ["Next.js", "React", "TypeScript", "Tailwind", "Node", "MongoDB"];

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-10">
      <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">
            ZakLab IDE
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-zinc-900 dark:text-white sm:text-5xl">
            Zakaria — Full-Stack Developer
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-600 dark:text-zinc-300 sm:text-lg">
            I build premium, performant web experiences with a focus on product
            velocity, clean systems, and smooth interactions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
            >
              View Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white cursor-pointer"
            >
              Contact
            </button>
          </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="space-y-4"
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Tech Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
