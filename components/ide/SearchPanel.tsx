"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";
import type { TabId } from "./IDELayout";

type SearchPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: TabId) => void;
};

const tabOptions: { id: TabId; label: string }[] = [
  { id: "home", label: "home.tsx" },
  { id: "projects", label: "projects.ts" },
  { id: "about", label: "about.md" },
  { id: "contact", label: "contact.json" },
];

export default function SearchPanel({
  isOpen,
  onClose,
  onSelectTab,
}: SearchPanelProps) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const tabResults = tabOptions.filter((tab) =>
      tab.label.toLowerCase().includes(normalized),
    );
    const projectResults = projects.filter((project) =>
      project.title.toLowerCase().includes(normalized),
    );
    // Keep results short so it feels snappy.
    return {
      tabs: normalized ? tabResults.slice(0, 4) : tabOptions,
      projects: normalized ? projectResults.slice(0, 6) : projectResults.slice(0, 3),
    };
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search command palette"
          className="fixed inset-0 z-40 flex items-start justify-center bg-black/30 px-4 py-16 backdrop-blur-sm"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            initial={reduceMotion ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <Search className="h-4 w-4 text-zinc-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tabs or projects..."
                aria-label="Search tabs or projects"
                className="w-full bg-transparent text-sm text-zinc-800 outline-none dark:text-zinc-100"
              />
            </div>
            <div className="max-h-[320px] overflow-y-auto p-3">
              <p className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Tabs
              </p>
              <div className="mt-2 space-y-1">
                {results.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(tab.id);
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    <span>{tab.label}</span>
                    <span className="text-xs text-zinc-400">Tab</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Projects
              </p>
              <div className="mt-2 space-y-1">
                {results.projects.length === 0 && (
                  <p className="px-3 py-2 text-sm text-zinc-500">
                    No projects found.
                  </p>
                )}
                {results.projects.map((project) => (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => {
                      onSelectTab("projects");
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    <span>{project.title}</span>
                    <span className="text-xs text-zinc-400">Project</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-zinc-200 px-4 py-2 text-xs text-zinc-500 dark:border-zinc-800">
              Press <span className="font-semibold">Esc</span> to close
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
