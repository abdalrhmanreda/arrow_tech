import Link from "next/link";
import { techData } from "@/lib/techData";
import Icon from "@/components/ui/Icon";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Services() {
  const { services } = techData;

  return (
    <section className="section section--subtle services" id="services">
      <div className="container">
        <SectionHeader
          eyebrow={services.header.badge}
          title={services.header.title}
          description={services.header.description}
        />

        <div className="services-grid">
          {services.items.map((item, idx) => (
            <article
              key={item.title}
              className={`card service-card ${idx === 0 ? "service-card--wide" : ""}`.trim()}
              data-reveal
              data-spotlight
            >
              <span
                className="icon-tile"
                aria-hidden="true"
                style={{ background: item.gradient }}
                dangerouslySetInnerHTML={{ __html: item.iconSvg }}
              />
              <h3 className="service-title">{item.title}</h3>
              <p className="service-description">{item.description}</p>
              <ul className="service-features">
                {item.features.map((feat) => (
                  <li key={feat}>
                    <Icon name="check" />
                    {feat}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="card service-card service-card--cta" data-reveal>
            <div>
              <h3 className="service-title">Not sure which service fits?</h3>
              <p className="service-description">
                Tell us about your project and we will recommend the right approach.
              </p>
            </div>
            <Link href="/#contact" className="btn btn-primary">
              Talk to us
              <Icon name="arrowRight" className="btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
