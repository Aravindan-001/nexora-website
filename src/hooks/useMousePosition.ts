"use client";

import { useEffect, useRef } from "react";

export interface MousePosition {
  x: number;
  y: number;
}

/**
 * Tracks mouse position. Returns a ref (not state) to avoid re-renders.
 * Consumers can read .current.x / .current.y in animation loops.
 */
export function useMousePosition() {
  const position = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      position.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return position;
}
