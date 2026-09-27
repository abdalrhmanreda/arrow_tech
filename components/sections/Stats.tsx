"use client";

import { useEffect, useRef, useState } from "react";
import { techData } from "@/lib/techData";

export default function Stats() {
  const { stats } = techData;
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          setAnimated(true);
          stats.forEach((item, index) => {
            const target = item.count;
            const duration = 2000;
            const stepTime = 16;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[index] = Math.floor(current);
                return next;
              });
            }, stepTime);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [animated, stats]);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="stats-container">
        {stats.map((stat, idx) => {
          const isPercent = stat.number.includes("%");
          const displayVal = animated
            ? `${counts[idx]}${isPercent ? "%" : "+"}`
            : stat.number;

          return (
            <div key={idx} className="stat-item">
              <span className="stat-number">{displayVal}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
