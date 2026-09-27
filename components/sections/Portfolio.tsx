"use client";

import { useRef, useState, useEffect } from "react";
import { techData } from "@/lib/techData";

export default function Portfolio() {
  const { portfolio } = techData;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".portfolio-card");
    const step = card ? card.offsetWidth + 28 : 420;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    if (activeImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-head">
        <div className="section-header">
          <div className="section-badge">{portfolio.header.badge}</div>
          <h2 className="section-title">{portfolio.header.title}</h2>
          <p className="section-description">{portfolio.header.description}</p>
        </div>

        <div className="portfolio-nav">
          <button onClick={() => scroll(-1)} aria-label="Previous projects">
            ←
          </button>
          <button onClick={() => scroll(1)} aria-label="Next projects">
            →
          </button>
        </div>
      </div>

      <div className="portfolio-track" ref={trackRef}>
        {portfolio.items.map((item, idx) => (
          <article
            key={idx}
            className={`portfolio-card ${idx % 2 === 1 ? "dark" : ""} ${
              item.image ? "has-image" : ""
            }`}
          >
            {item.image ? (
              <div
                className="portfolio-card-image-wrapper"
                onClick={() => setActiveImage(item.image!)}
                title="Click to view full image"
              >
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="portfolio-card-image-blur"
                />
                <img
                  src={item.image}
                  alt={item.title}
                  className="portfolio-card-image"
                />
                <span className="portfolio-image-expand-badge">🔍 Zoom</span>
              </div>
            ) : null}

            <div className="portfolio-card-body">
              {!item.image && item.icon ? (
                <div className="portfolio-card-icon">{item.icon}</div>
              ) : null}
              <div className="portfolio-category">{item.category}</div>
              <h3 className="portfolio-title" dir="auto">{item.title}</h3>
              <p className="portfolio-description" dir="auto">{item.description}</p>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-card-link"
                >
                  Visit Website →
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {activeImage && (
        <div
          className="portfolio-lightbox-overlay"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="portfolio-lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="portfolio-lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label="Close full view"
            >
              ✕
            </button>
            <img
              src={activeImage}
              alt="Project Preview"
              className="portfolio-lightbox-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}
