import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-6 dark:bg-[#0b0d14]">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200/70 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.15)] dark:border-white/10 dark:bg-zinc-950/90">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-zinc-900 dark:text-white">
          This file is missing.
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
          Looks like the tab you tried to open doesn’t exist. Let’s get you back to
          the IDE.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Return to ZakLab
          </Link>
        </div>
      </div>
    </div>
  );
}
