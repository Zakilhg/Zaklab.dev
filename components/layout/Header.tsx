import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LogoLoader } from "@/components/ui/LogoLoader";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#services", label: "Services" },
  ...(projects.length ? [{ href: "/#work", label: "Work" }] : []),
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header data-autohide className="sticky top-0 z-20 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <LogoLoader mode="intro" className="size-7 shrink-0" />
          {site.name}
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks items={nav} />
        </nav>
        <div className="flex items-center gap-1">
          <span className="hidden sm:block">
            <ButtonLink href={site.resume.href} size="sm" variant="secondary">
              Résumé
            </ButtonLink>
          </span>
          <ThemeToggle />
          <MobileMenu items={nav} email={site.email} resume={site.resume.href} />
        </div>
      </div>
      {/* Reading progress (scrubbed by components/motion/Motion.tsx; hidden without JS). */}
      <div data-progress aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent" />
    </header>
  );
}
