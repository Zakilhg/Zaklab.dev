"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Progressive-enhancement motion layer. Renders nothing; wires behaviour to data attributes:
 *   [data-reveal]       fades and rises in when scrolled into view
 *   [data-split]        heading reveals line by line out of a mask (GSAP SplitText)
 *   [data-progress]     reading-progress bar, scrubbed to page scroll
 *   [data-magnetic]     button drifts toward a fine pointer
 *   [data-marquee]      stack ribbon speeds up with scroll velocity
 *   [data-footer-mark]  footer wordmark rises as the page bottoms out
 *   [data-autohide]     header hides while scrolling down, returns on scroll up
 *   [data-spotlight]    soft accent glow that follows a fine pointer (CSS in globals.css)
 *
 * GSAP is imported lazily once the browser is idle, so it never competes with first paint.
 * Only elements that start below the fold are ever hidden, so nothing on screen flashes.
 * Nothing animates under prefers-reduced-motion, and without JS every element is simply visible.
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

  // Auto-hiding header. CSS keeps it visible while anything inside it has focus.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-autohide]");
    if (!header) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      header.dataset.hidden = String(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      delete header.dataset.hidden;
    };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const cleanups: (() => void)[] = [];

      const ctx = gsap.context(() => {
        const bar = document.querySelector("[data-progress]");
        if (bar) {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
        }

        // Split into masked lines and slide each up. On headings SplitText keeps an aria-label
        // with the full text, so screen readers still hear one heading, not fragments.
        gsap.utils
          .toArray<HTMLElement>("[data-split]")
          .filter(belowFold)
          .forEach((el) => {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              // Headings get an aria-label with the full text; a <p> may not carry one.
              aria: /^H[1-6]$/.test(el.tagName) ? "auto" : "none",
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 110,
                  duration: 1.1,
                  ease: "expo.out",
                  stagger: 0.09,
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                }),
            });
          });

        // Opacity (not visibility) keeps links focusable; focusing scrolls them in, which reveals them.
        const below = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(belowFold);
        gsap.set(below, { opacity: 0, y: 32 });
        ScrollTrigger.batch(below, {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, overwrite: true }),
        });

        // Hero name: the two lines drift apart as the hero scrolls away.
        const lines = gsap.utils.toArray<HTMLElement>("#hero-heading .line-mask");
        lines.forEach((line, i) => {
          gsap.to(line, {
            xPercent: i === 0 ? -6 : 6,
            ease: "none",
            scrollTrigger: { trigger: "#hero-heading", start: "top top+=80", end: "bottom top", scrub: 0.5 },
          });
        });

        const mark = document.querySelector("[data-footer-mark]");
        if (mark) {
          gsap.from(mark, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
          });
        }

        // Marquee: the CSS animation runs on its own; scroll velocity briefly speeds it up.
        const anim = document.querySelector("[data-marquee]")?.getAnimations()[0];
        if (anim) {
          let boost = 0;
          ScrollTrigger.create({
            onUpdate: (self) => {
              boost = Math.max(boost, Math.min(Math.abs(self.getVelocity()) / 300, 5));
            },
          });
          const tick = () => {
            if (boost < 0.01) return;
            boost *= 0.93;
            anim.playbackRate = 1 + boost;
          };
          gsap.ticker.add(tick);
          cleanups.push(() => {
            gsap.ticker.remove(tick);
            anim.playbackRate = 1;
          });
        }

        if (finePointer) {
          gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
            const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
            const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              x((e.clientX - (r.left + r.width / 2)) * 0.3);
              y((e.clientY - (r.top + r.height / 2)) * 0.4);
            };
            const leave = () => {
              x(0);
              y(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
        }
      });

      revert = () => {
        cleanups.forEach((fn) => fn());
        ctx.revert();
      };
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(() => void start(), { timeout: 1500 })
      : window.setTimeout(() => void start(), 300);

    return () => {
      cancelled = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
      revert?.();
    };
  }, [pathname]);

  return null;
}
