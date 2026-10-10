import { techData } from "@/lib/techData";

export default function About() {
  const { about } = techData;

  return (
    <section className="section about" id="about">
      <div className="container about-container">
        <div className="about-content" data-reveal>
          <span className="eyebrow">{about.badge}</span>
          <h2 className="section-title">{about.title}</h2>
          <p className="section-description">{about.description}</p>
          <p className="about-mission">{about.mission}</p>
        </div>

        <ul className="card about-values" data-reveal>
          {about.values.map((val) => (
            <li key={val.title} className="value-row">
              <span
                className="icon-tile"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: val.iconSvg }}
              />
              <div>
                <h3>{val.title}</h3>
                <p>{val.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
