import { techData } from "@/lib/techData";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Process() {
  const { process } = techData;

  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeader
          eyebrow="Our Process"
          title={process.title}
          description="A clear five-step path from first conversation to long-term support."
        />

        <ol className="process-steps">
          {process.steps.map((step) => (
            <li key={step.step} className="process-step" data-step={step.step} data-reveal>
              <div className="step-header">
                <span className="step-number">{step.step}</span>
                <span
                  className="icon-tile"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: step.iconSvg }}
                />
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
