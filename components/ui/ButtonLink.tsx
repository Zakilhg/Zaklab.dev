import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  size?: "md" | "sm";
  /** Drifts toward the pointer on hover (fine pointers only; wired in Motion.tsx). */
  magnetic?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ease-out";
const sizes = {
  md: "min-h-12 px-6 text-[15px]",
  sm: "min-h-11 px-4 text-sm",
};
const variants = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-border bg-surface text-fg hover:border-fg",
  ghost: "text-muted hover:text-fg hover:bg-surface",
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** A link styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  icon,
  size = "md",
  magnetic = false,
  className = "",
}: Props) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const extra = magnetic ? { "data-magnetic": "" } : {};
  const content = (
    <>
      {icon && <Icon name={icon} className="size-[1.1em] shrink-0" />}
      {children}
    </>
  );

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...extra}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  // mailto: and static files (PDF) must be plain anchors, not client-side routes.
  if (href.startsWith("mailto:") || /\.[a-z0-9]+$/i.test(href)) {
    return (
      <a href={href} className={cls} {...extra}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...extra}>
      {content}
    </Link>
  );
}
