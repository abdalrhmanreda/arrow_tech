import { techData } from "@/lib/techData";

export default function Process() {
  const { process } = techData;

  return (
    <section className="process" id="process">
      <div className="section-header">
        <div className="section-badge">OUR PROCESS</div>
        <h2 className="section-title">{process.title}</h2>
      </div>

      <div className="process-steps">
        {process.steps.map((step, idx) => (
          <div key={idx} className="process-step">
            <div className="step-header">
              <span className="step-number">{step.step}</span>
              <div
                className="step-icon"
                dangerouslySetInnerHTML={{ __html: step.iconSvg }}
              />
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
