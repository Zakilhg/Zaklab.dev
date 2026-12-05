"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { href: string; label: string };

/** Primary nav with scroll-spy: the link for the section in the middle of the viewport is marked current. */
export function NavLinks({ items }: { items: Item[] }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = items
      .map((i) => document.getElementById(i.href.split("#")[1] ?? ""))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items, pathname]);

  const current = pathname === "/" ? active : null;

  return (
    <ul className="flex items-center gap-1 text-sm">
      {items.map((item) => {
        const isActive = current === item.href.split("#")[1];
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={`relative rounded-full px-3 py-2 transition-colors duration-150 hover:text-fg after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                isActive ? "text-fg after:scale-x-100" : "text-muted after:scale-x-0"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
