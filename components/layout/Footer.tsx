import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 py-10 text-sm text-black/60 dark:border-white/10 dark:text-white/60">
      <Container className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} ZakLab. All rights reserved.</p>
        <p className="text-black/50 dark:text-white/50">
          Built with Next.js, Tailwind, and Vercel.
        </p>
      </Container>
    </footer>
  );
}
