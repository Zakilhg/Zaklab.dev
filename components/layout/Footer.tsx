import { site } from "@/content/site";
import { LocalTime } from "./LocalTime";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="wrap grid gap-8 py-10 text-sm text-muted sm:grid-cols-3 sm:items-end">
        <div>
          <p className="label text-subtle">Local time</p>
          <p className="mt-2 text-base text-fg">
            <LocalTime /> · Lorton, VA
          </p>
        </div>
        <p className="sm:text-center">
          © {new Date().getFullYear()} {site.name} ·{" "}
          <a
            href={site.sourceCode}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-fg hover:decoration-accent"
          >
            View source<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <p className="sm:text-right">
          <a href="#main" className="draw-underline text-base font-semibold text-fg">
            Back to top ↑
          </a>
        </p>
      </div>
      {/* Oversized wordmark, decorative. Rises into place as the page bottoms out (Motion.tsx). */}
      <div aria-hidden="true" className="wrap select-none">
        <p data-footer-mark className="display pb-[0.06em] text-[clamp(5rem,27vw,25rem)] leading-[0.8]">
          zaklab<span className="caret" />
        </p>
      </div>
    </footer>
  );
}
