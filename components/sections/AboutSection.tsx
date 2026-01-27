"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">
          About me
        </h2>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
          I’m a full-stack developer who loves building tools that feel fast,
          thoughtful, and elegant. My focus is on clean architecture, scalable
          APIs, and front-end detail work that makes products feel premium.
        </p>

        <div className="mt-6 space-y-5 text-sm text-zinc-600 dark:text-zinc-300">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              What I’m good at
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Designing modern UI systems and interaction patterns.</li>
              <li>Building full-stack Next.js apps with clean data layers.</li>
              <li>Shipping fast with strong attention to performance.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              What I’m learning
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Advanced motion design and micro-interactions.</li>
              <li>Observability for full-stack systems.</li>
              <li>Design systems that scale across products.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Goals
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Partner with teams to ship high-impact products.</li>
              <li>Build developer-first tooling with premium UX.</li>
              <li>Keep learning and iterating on my craft.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
