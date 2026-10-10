interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  /** Heading level. Page-level heroes pass 1. */
  level?: 1 | 2;
}

export default function SectionHeader({ eyebrow, title, description, center, level = 2 }: SectionHeaderProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={`section-header ${center ? "section-header--center" : ""}`.trim()} data-reveal>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Heading className="section-title">{title}</Heading>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
