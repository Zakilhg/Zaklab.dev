import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="wrap py-28 sm:py-36">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn’t exist.</h1>
      <p className="mt-4 max-w-[50ch] text-lg text-muted">The link may be old, or the URL has a typo.</p>
      <div className="mt-8">
        <ButtonLink href="/" icon="arrow-left">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
