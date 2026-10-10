import Link from "next/link";
import { techData } from "@/lib/techData";
import Icon from "@/components/ui/Icon";

export default function Hero() {
  const { hero } = techData;
  const [primaryBtn, secondaryBtn] = hero.buttons;
  const [, topChip, bottomChip] = hero.floatingCards;

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-aurora hero-aurora--1" />
        <span className="hero-aurora hero-aurora--2" />
        <span className="hero-aurora hero-aurora--3" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" aria-hidden="true"></span> {hero.badge}
          </div>

          <h1 className="hero-title">
            {hero.title.text}
            <span className="hero-highlight">{hero.title.highlight}</span>
            {hero.title.end}
          </h1>

          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <Link href={primaryBtn.href} className="btn btn-accent btn-lg">
              {primaryBtn.text}
              <Icon name="arrowRight" className="btn-arrow" />
            </Link>
            <Link href={secondaryBtn.href} className="btn btn-secondary btn-lg">
              {secondaryBtn.text}
            </Link>
          </div>

          <dl className="hero-metrics" aria-label="Company highlights">
            {hero.metrics.map((metric) => (
              <div key={metric.label} className="hero-metric">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="hero-frame">
            <div className="hero-media">
              <div className="hero-media-bar" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <img
                src={hero.backgroundImage}
                alt=""
                width={1024}
                height={682}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>

          <div className="card hero-chip hero-chip--top">
            <span
              className="icon-tile"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: topChip.iconSvg }}
            />
            <div>
              <strong>{topChip.title}</strong>
              <span>{topChip.text}</span>
            </div>
          </div>

          <div className="card hero-chip hero-chip--bottom">
            <span
              className="icon-tile"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: bottomChip.iconSvg }}
            />
            <div>
              <strong>{bottomChip.title}</strong>
              <span>{bottomChip.text}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
