"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { techData } from "@/lib/techData";
import Dialog from "@/components/ui/Dialog";
import Icon from "@/components/ui/Icon";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Portfolio() {
  const { portfolio } = techData;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<{ src: string; title: string } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".portfolio-card");
    const step = card ? card.offsetWidth + 20 : 400;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container portfolio-head">
        <SectionHeader
          eyebrow={portfolio.header.badge}
          title={portfolio.header.title}
          description={portfolio.header.description}
        />

        <div className="portfolio-nav">
          <button
            type="button"
            className="icon-btn"
            onClick={() => scroll(-1)}
            disabled={edges.start}
            aria-label="Previous projects"
          >
            <Icon name="chevronLeft" size={18} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => scroll(1)}
            disabled={edges.end}
            aria-label="Next projects"
          >
            <Icon name="chevronRight" size={18} />
          </button>
        </div>
      </div>

      <div
        className="portfolio-track"
        ref={trackRef}
        onScroll={updateEdges}
        role="region"
        aria-label="Featured projects"
        tabIndex={0}
      >
        {portfolio.items.map((item) => (
          <article key={item.title} className="card portfolio-card">
            {item.image ? (
              <button
                type="button"
                className="portfolio-card-media"
                onClick={() => setActive({ src: item.image!, title: item.title })}
                aria-label={`View full image: ${item.title}`}
              >
                <img src={item.image} alt="" loading="lazy" decoding="async" />
                <span className="portfolio-expand" aria-hidden="true">
                  <Icon name="expand" />
                </span>
              </button>
            ) : null}

            <div className="portfolio-card-body">
              {!item.image && item.icon ? (
                <div className="portfolio-card-icon" aria-hidden="true">
                  {item.icon}
                </div>
              ) : null}
              <div className="portfolio-category">{item.category}</div>
              <h3 className="portfolio-title" dir="auto">{item.title}</h3>
              <p className="portfolio-description" dir="auto">{item.description}</p>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link text-link--icon"
                >
                  Visit website
                  <Icon name="arrowUpRight" size={14} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <Dialog
        open={active !== null}
        onClose={() => setActive(null)}
        title={active ? `${active.title} preview` : "Project preview"}
        size="media"
      >
        {active ? <img src={active.src} alt={active.title} className="lightbox-img" /> : null}
      </Dialog>
    </section>
  );
}
