import { techData } from "@/lib/techData";

export default function Services() {
  const { services } = techData;

  return (
    <section className="services" id="services">
      <div className="section-header">
        <div className="section-badge">{services.header.badge}</div>
        <h2 className="section-title">{services.header.title}</h2>
        <p className="section-description">{services.header.description}</p>
      </div>

      <div className="services-grid">
        {services.items.map((item, idx) => (
          <div key={idx} className="service-card">
            <div
              className="service-icon"
              dangerouslySetInnerHTML={{ __html: item.iconSvg }}
            />
            <h3 className="service-title">{item.title}</h3>
            <p className="service-description">{item.description}</p>
            <ul className="service-features">
              {item.features.map((feat, fIdx) => (
                <li key={fIdx}>{feat}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
