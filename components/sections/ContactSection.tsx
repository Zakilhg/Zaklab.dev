"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const email = "hello@zaklab.dev";
const links = [
  { label: "GitHub", value: "https://github.com/Zakilhg" },
  { label: "LinkedIn", value: "https://www.linkedin.com/in/zakarialahgaz/" },
];

export default function ContactSection() {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const sender = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!sender || !message) {
      setFormStatus("error");
      return;
    }

    try {
      setFormStatus("sending");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: sender, message }),
      });

      if (!response.ok) {
        throw new Error("Failed to send.");
      }

      form.reset();
      setFormStatus("sent");
      setTimeout(() => setFormStatus("idle"), 2500);
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">
            Contact
          </h2>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 cursor-pointer"
          >
            Copy email
          </button>
        </div>
        <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed">
{`{
  "email": "${email}",
  "links": {
    "github": "${links[0].value}",
    "linkedin": "${links[1].value}"
  }
}`}
          </pre>
        </div>
        <p aria-live="polite" className="mt-2 text-xs text-emerald-500">
          {copied ? "Email copied to clipboard." : " "}
        </p>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          Send a message
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Share your project details and I’ll get back to you quickly.
        </p>
        <form className="mt-4 grid gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            aria-label="Name"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            aria-label="Email"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            aria-label="Message"
            rows={4}
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
          <button
            type="submit"
            disabled={formStatus === "sending"}
            className="mt-2 inline-flex w-fit cursor-pointer items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {formStatus === "sending"
              ? "Sending..."
              : formStatus === "sent"
                ? "Message Sent"
                : "Send Message"}
          </button>
        </form>
        <p aria-live="polite" className="text-xs text-emerald-500">
          {formStatus === "sent" ? "Your message is on its way." : " "}
        </p>
        {formStatus === "error" && (
          <p className="text-xs text-rose-500">
            Something went wrong. Please try again.
          </p>
        )}
        {/* TODO: Add analytics + event tracking for outbound clicks. */}
      </motion.div>
      {/* TODO: Add a blog tab with long-form writing. */}
    </div>
  );
}
