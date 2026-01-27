"use client";

import { Github, Linkedin, Mail, Search, Folder } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const iconClass =
  "h-5 w-5 text-zinc-600 transition-colors dark:text-zinc-300";

type SideBarProps = {
  onSearch: () => void;
};

export default function SideBar({ onSearch }: SideBarProps) {
  const reduceMotion = useReducedMotion();
  const hover = reduceMotion ? undefined : { scale: 1.08 };

  return (
    <aside className="flex w-full items-center gap-4 border-b border-zinc-200/60 bg-zinc-50/70 px-3 py-2 dark:border-white/10 dark:bg-zinc-900/40 sm:w-14 sm:flex-col sm:gap-5 sm:border-b-0 sm:border-r">
      <motion.button
        type="button"
        aria-label="Explorer"
        whileHover={hover}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-transparent hover:bg-zinc-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-600"
      >
        <Folder className={iconClass} />
      </motion.button>
      <motion.button
        type="button"
        aria-label="Search"
        whileHover={hover}
        onClick={onSearch}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-transparent hover:bg-zinc-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-600"
      >
        <Search className={iconClass} />
      </motion.button>
      <div className="flex items-center gap-3 sm:flex-col sm:gap-5">
        <motion.a
          href="https://github.com/Zakilhg"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          whileHover={hover}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-zinc-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-600"
        >
          <Github className={iconClass} />
        </motion.a>
        <motion.a
          href="https://www.linkedin.com/in/zakarialahgaz/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          whileHover={hover}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-zinc-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-600"
        >
          <Linkedin className={iconClass} />
        </motion.a>
        <motion.a
          href="mailto:hello@zaklab.dev"
          aria-label="Email"
          whileHover={hover}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-zinc-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-600"
        >
          <Mail className={iconClass} />
        </motion.a>
      </div>
    </aside>
  );
}
