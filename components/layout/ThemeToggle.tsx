"use client";

import { useTheme } from "next-themes";
import { Icon } from "@/components/ui/Icon";

/**
 * Both icons render on the server; CSS picks the visible one from the `dark` class,
 * so there is no hydration mismatch and no "mounted" re-render.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-surface hover:text-fg"
    >
      <Icon name="moon" className="size-5 dark:hidden" />
      <Icon name="sun" className="hidden size-5 dark:block" />
      <span className="sr-only">Toggle dark mode</span>
    </button>
  );
}
