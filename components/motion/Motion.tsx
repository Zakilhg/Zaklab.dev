"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Progressive-enhancement motion layer. Renders nothing; wires behaviour to data attributes:
 *   [data-reveal]        fades/rises in when scrolled into view (only if it starts below the fold)
 *   [data-progress]      reading-progress bar (scaleX scrubbed to page scroll)
 *   [data-timeline]      container whose [data-timeline-line] draws with scroll and whose
 *                        [data-timeline-dot]s light up as they pass
 *   [data-spotlight]     soft accent glow that follows a fine pointer (CSS in globals.css)
 *
 * GSAP is imported lazily after the browser is idle, so it never competes with first paint.
 * Nothing runs under prefers-reduced-motion, and without JS every element is simply visible.
 */
export function Motion() {
  const pathname = usePathname();

  // Spotlight: cheap delegated pointer tracking, fine pointers only.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const bar = document.querySelector("[data-progress]");
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
          );
        }

        // Only hide what the visitor can't see yet — anything already on screen stays put (no flash).
        // Opacity (not visibility) keeps links focusable; focusing scrolls them in, which reveals them.
        const below = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
        gsap.set(below, { opacity: 0, y: 24 });
        ScrollTrigger.batch(below, {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, overwrite: true }),
        });

        gsap.utils.toArray<HTMLElement>("[data-timeline]").forEach((tl) => {
          const line = tl.querySelector("[data-timeline-line]");
          if (line) {
            gsap.fromTo(
              line,
              { scaleY: 0 },
              { scaleY: 1, ease: "none", scrollTrigger: { trigger: tl, start: "top 70%", end: "bottom 55%", scrub: 0.4 } },
            );
          }
          tl.querySelectorAll<HTMLElement>("[data-timeline-dot]").forEach((dot) => {
            dot.dataset.active = "false";
            ScrollTrigger.create({
              trigger: dot,
              start: "top 62%",
              onEnter: () => (dot.dataset.active = "true"),
              onLeaveBack: () => (dot.dataset.active = "false"),
            });
          });
        });
      });

      revert = () => ctx.revert();
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => void start(), { timeout: 1500 }) : window.setTimeout(() => void start(), 300);

    return () => {
      cancelled = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
      revert?.();
    };
  }, [pathname]);

  return null;
}
