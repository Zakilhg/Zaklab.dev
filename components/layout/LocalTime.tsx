"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
};
// The string only changes once a minute, so React re-renders at most that often.
const now = () => fmt.format(new Date());
const server = () => "";

/** My local time (US Eastern). Empty in the static HTML, filled in on the client. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, now, server);
  return <time suppressHydrationWarning>{time || "Eastern Time"}</time>;
}
