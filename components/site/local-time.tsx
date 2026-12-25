"use client";

import { useSyncExternalStore } from "react";

const clock = new Intl.DateTimeFormat("en", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Dubai",
});

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 5000);
  return () => clearInterval(timer);
}

/** The page is prerendered, so the time only appears once the browser takes over. */
export default function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => clock.format(new Date()),
    () => null,
  );

  return <>{time ? `${time} now, UTC+4` : "UTC+4"}</>;
}
