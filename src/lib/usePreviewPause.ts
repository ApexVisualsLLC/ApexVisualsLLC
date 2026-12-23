"use client";

import { useState, useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
function watchReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/* Previews start on their own unless the visitor prefers reduced motion; the button wins. */
export function usePreviewPause(): [boolean, () => void] {
  const reduced = useSyncExternalStore(
    watchReducedMotion,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;
  return [paused, () => setChoice(!paused)];
}
