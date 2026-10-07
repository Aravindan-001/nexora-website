"use client";

import { useEffect, useState } from "react";

/**
 * Returns the scroll progress (0–1) of a given element ref.
 * Useful for scroll-triggered section transitions.
 */
export function useScrollProgress(
  ref: React.RefObject<HTMLElement | null>
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handler = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const total = rect.height + windowH;
      const passed = windowH - rect.top;
      setProgress(Math.min(1, Math.max(0, passed / total)));
    };

    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [ref]);

  return progress;
}
