"use client";

import { useEffect } from "react";

/**
 * Fades elements marked with data-reveal into view as they enter the viewport.
 * Content stays fully visible without JavaScript and for visitors who prefer reduced motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (targets.length === 0 || !("IntersectionObserver" in window)) return;

    // Stagger siblings so grids cascade instead of appearing all at once.
    const seen = new Map<Element, number>();
    targets.forEach((el) => {
      const parent = el.parentElement as Element;
      const index = seen.get(parent) ?? 0;
      seen.set(parent, index + 1);
      el.style.transitionDelay = `${Math.min(index, 6) * 60}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    root.classList.add("reveal");
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal");
      targets.forEach((el) => {
        el.classList.remove("is-visible");
        el.style.transitionDelay = "";
      });
    };
  }, []);

  return null;
}
