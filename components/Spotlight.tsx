"use client";

import { useEffect } from "react";

/**
 * Tracks the pointer over elements marked with data-spotlight and exposes its position
 * as --mx / --my CSS variables, which the service cards use for a cursor-following glow.
 * Does nothing on touch devices.
 */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-spotlight]"));
    if (targets.length === 0) return;

    let frame = 0;
    let last: { x: number; y: number } | null = null;
    const margin = 120;

    const update = () => {
      frame = 0;
      if (!last) return;
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (
          last.x < rect.left - margin ||
          last.x > rect.right + margin ||
          last.y < rect.top - margin ||
          last.y > rect.bottom + margin
        ) {
          continue;
        }
        el.style.setProperty("--mx", `${last.x - rect.left}px`);
        el.style.setProperty("--my", `${last.y - rect.top}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
