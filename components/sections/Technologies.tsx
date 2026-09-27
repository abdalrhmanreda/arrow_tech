import { techData } from "@/lib/techData";

export default function Technologies() {
  const { technologies } = techData;

  return (
    <section className="technologies" id="technologies">
      <div className="section-header">
        <div className="section-badge">{technologies.header.badge}</div>
        <h2 className="section-title">{technologies.header.title}</h2>
        <p className="section-description">{technologies.header.description}</p>
      </div>

      <div className="tech-grid">
        {technologies.items.map((item, idx) => (
          <div key={idx} className="tech-item">
            <div className="tech-logo">
              {item.iconClass && <i className={item.iconClass}></i>}
            </div>
            <div className="tech-name">{item.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
