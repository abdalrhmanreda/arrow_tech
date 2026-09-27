"use client";

import Link from "next/link";
import { techData } from "@/lib/techData";

export default function Hero() {
  const { hero } = techData;
  const [primaryBtn, secondaryBtn] = hero.buttons;
  const [mainMetric, ...inlineMetrics] = hero.metrics;
  const featureCard = hero.floatingCards[2];

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot"></span> {hero.badge}
          </div>

          <h1 className="hero-title">
            {hero.title.text}
            <span className="hero-highlight">{hero.title.highlight}</span>
            {hero.title.end}
          </h1>

          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <Link href={primaryBtn.href} className="btn btn-primary">
              {primaryBtn.text}
              <span className="btn-arrow">→</span>
            </Link>
            <Link href={secondaryBtn.href} className="hero-link">
              {secondaryBtn.text}
            </Link>
          </div>

          <div className="hero-trusted">
            <span className="hero-trusted-label">
              Trusted by startups and enterprises
            </span>
            {inlineMetrics.map((metric, idx) => (
              <div key={idx} className="hero-metric-inline">
                <span className="value">{metric.value}</span>
                <span className="label">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-grid">
            <div
              className="visual-card visual-photo"
              style={{ backgroundImage: `url(${hero.backgroundImage})` }}
            >
              <div
                className="visual-photo-icon"
                dangerouslySetInnerHTML={{ __html: hero.floatingCards[0].iconSvg }}
              />
            </div>

            <div className="visual-card visual-stat">
              <span className="visual-stat-value">{mainMetric.value}</span>
              <span className="visual-stat-label">{mainMetric.label} for clients who trust us with their products</span>
              <div className="visual-stat-bar">
                <span></span>
              </div>
            </div>

            <div className="visual-card visual-dark">
              <div>
                <div className="visual-dark-eyebrow">{featureCard.title}</div>
                <div className="visual-dark-title">{featureCard.text}</div>
              </div>
              <div className="visual-bars">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
