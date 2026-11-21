import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200×630 social card. Rendered once at build time. */
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0f14",
          color: "#e8eaed",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 28, color: "#34d399" }}>
          {/* zaklab symbol (Caret Z) — same paths as components/ui/Logo.tsx */}
          <svg width="72" height="72" viewBox="0 0 256 256">
            <path fill="#e8eaed" d="M39.25 28H216.75V68L96.75 188H156.75V228H39.25V188L159.25 68H39.25Z" />
            <path fill="#34d399" d="M176.75 128H216.75V228H176.75Z" />
          </svg>
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 36, color: "#b0b7c2", lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8d96a3" }}>
          <span>zaklab.dev</span>
          <span>Laravel · React · Node.js · MongoDB</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
