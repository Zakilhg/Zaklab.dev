"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import type { TabId } from "./IDELayout";

type StatusBarProps = {
  activeTab: TabId;
};

export default function StatusBar({ activeTab }: StatusBarProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/60 bg-zinc-50/70 px-3 py-2 text-xs text-zinc-600 dark:border-white/10 dark:bg-zinc-900/40 dark:text-zinc-300">
      <span className="font-medium uppercase tracking-wide">{activeTab}</span>
      <span suppressHydrationWarning>
        {mounted ? (resolvedTheme === "dark" ? "Dark" : "Light") : "Theme"} Theme
      </span>
      <span>DMV Area</span>
      <span>Ready</span>
    </div>
  );
}
