import { techData } from "@/lib/techData";
import SectionHeader from "@/components/ui/SectionHeader";

/**
 * Two rows of technology chips scroll in opposite directions and pause on hover.
 * Each row holds the list twice so the loop is seamless; the copies are hidden from
 * assistive tech, and reduced-motion users get a single static, wrapped row.
 */
export default function Technologies() {
  const { technologies } = techData;
  const items = technologies.items;
  const reversed = [...items].reverse();

  const renderItems = (list: typeof items, hidden: boolean) =>
    list.map((item, index) => (
      <li key={`${item.name}-${hidden ? "copy" : "main"}-${index}`} className="card tech-item" aria-hidden={hidden || undefined}>
        <span className="tech-logo" aria-hidden="true">
          {item.iconClass && <i className={item.iconClass}></i>}
        </span>
        <span className="tech-name">{item.name}</span>
      </li>
    ));

  return (
    <section className="section section--subtle technologies" id="technologies">
      <div className="container">
        <SectionHeader
          eyebrow={technologies.header.badge}
          title={technologies.header.title}
          description={technologies.header.description}
          center
        />
      </div>

      <div className="tech-marquee" data-reveal>
        <ul className="tech-track" aria-label="Technologies we use">
          {renderItems(items, false)}
          {renderItems(items, true)}
        </ul>
        <ul className="tech-track tech-track--reverse" aria-hidden="true">
          {renderItems(reversed, true)}
          {renderItems(reversed, true)}
        </ul>
      </div>
    </section>
  );
}
