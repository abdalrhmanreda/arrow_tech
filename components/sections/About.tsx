import { techData } from "@/lib/techData";

export default function About() {
  const { about } = techData;

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="section-badge">{about.badge}</div>
          <h2 className="section-title">{about.title}</h2>
          <p className="section-description">{about.description}</p>
          <div className="about-mission">
            <p>&ldquo;{about.mission}&rdquo;</p>
          </div>
        </div>

        <div className="about-values">
          {about.values.map((val, idx) => (
            <div key={idx} className="value-card">
              <div
                className="value-icon"
                dangerouslySetInnerHTML={{ __html: val.iconSvg }}
              />
              <div className="value-info">
                <h3>{val.title}</h3>
                <p>{val.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
