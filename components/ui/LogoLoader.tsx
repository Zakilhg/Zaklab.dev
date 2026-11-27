/**
 * The Caret Z, animated as typing: top bar → diagonal → bottom bar are "typed" while the caret blinks,
 * then backspaced in reverse and typed again. Pure CSS (see .zl-* in globals.css), so it runs before
 * hydration and needs no JavaScript.
 *
 *   mode="loop"   loading indicator (role="status", labelled for screen readers)
 *   mode="intro"  types once, then rests as the normal logo (decorative)
 */
type Props = { mode?: "loop" | "intro"; className?: string; label?: string };

export function LogoLoader({ mode = "loop", className = "", label = "Loading" }: Props) {
  const svg = (
    <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false" className={`zl zl-${mode} ${className}`}>
      {/* Pieces overlap by 0.5 units at the joins so no hairline seams show while drawing. */}
      <path className="zl-top" fill="currentColor" d="M39.25 28H216.75V68.5H39.25Z" />
      <path className="zl-diag" fill="currentColor" d="M159.75 67.5H216.75L96.25 188.5H38.75Z" />
      <path className="zl-bottom" fill="currentColor" d="M39.25 187.5H156.75V228H39.25Z" />
      <path className="zl-caret fill-accent" d="M176.75 128H216.75V228H176.75Z" />
    </svg>
  );

  if (mode === "intro") return svg;
  return (
    <div role="status" className="inline-flex flex-col items-center gap-3">
      {svg}
      <span className="sr-only">{label}</span>
    </div>
  );
}
