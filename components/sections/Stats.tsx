"use client";

import { useEffect, useRef, useState } from "react";
import { techData } from "@/lib/techData";

const DURATION_MS = 1200;

export default function Stats() {
  const { stats } = techData;
  const sectionRef = useRef<HTMLElement>(null);
  // null renders the final values, which is also what crawlers and reduced-motion users see.
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION_MS, 1);
          if (t < 1) {
            setProgress(1 - Math.pow(1 - t, 3));
            frame = requestAnimationFrame(tick);
          } else {
            setProgress(null);
          }
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="stats" ref={sectionRef} aria-label="Key figures">
      <dl className="container stats-container">
        {stats.map((stat) => {
          const suffix = stat.number.includes("%") ? "%" : "+";
          const value = progress === null ? stat.number : `${Math.floor(stat.count * progress)}${suffix}`;

          return (
            <div key={stat.label} className="stat-item">
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-number">{value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
