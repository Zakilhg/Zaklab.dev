"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useCallback, useRef } from "react";
import { TabId } from "./IDELayout";

type TabContentProps = {
  activeTab: TabId;
  content: Record<TabId, ReactNode>;
};

export default function TabContent({ activeTab, content }: TabContentProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(56,189,248,0.12), transparent 60%)`;

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (reduceMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
    },
    [reduceMotion, x, y],
  );

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative flex-1 overflow-y-auto px-6 py-6 sm:px-8"
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background }}
        />
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          role="tabpanel"
          aria-label={`${activeTab} tab`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
          className="relative min-h-full"
        >
          {content[activeTab]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
