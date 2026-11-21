/**
 * zaklab symbol — the "Caret Z": a Z mid-keystroke whose last stroke is a text caret (also reads "Zl").
 * The Z follows the text colour; the caret uses the theme accent. Masters live in public/brand/.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false" className={className}>
      <path fill="currentColor" d="M39.25 28H216.75V68L96.75 188H156.75V228H39.25V188L159.25 68H39.25Z" />
      <path className="fill-accent" d="M176.75 128H216.75V228H176.75Z" />
    </svg>
  );
}
