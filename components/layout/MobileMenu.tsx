"use client";

import Link from "next/link";
import { useRef } from "react";

type Item = { href: string; label: string };

/**
 * Small-screen navigation in a native modal <dialog>: the browser traps focus, makes the page
 * behind it inert, closes on Esc and returns focus to the Menu button.
 */
export function MobileMenu({ items, email, resume }: { items: Item[]; email: string; resume: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold lg:hidden"
      >
        Menu
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="wrap flex min-h-full flex-col py-4">
          <div className="flex h-12 items-center justify-between">
            <p className="label text-subtle">Menu</p>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border px-4 text-sm font-semibold"
            >
              Close
            </button>
          </div>
          <nav aria-label="Primary" className="mt-10">
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-baseline gap-4 py-1 text-5xl font-semibold tracking-[-0.04em]"
                  >
                    <span className="label text-accent" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 border-t border-border pt-6">
            <a href={`mailto:${email}`} className="block break-all text-lg font-semibold text-accent">
              {email}
            </a>
            <a href={resume} className="block text-lg font-semibold">
              Download résumé
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
