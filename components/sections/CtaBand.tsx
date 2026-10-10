import Link from "next/link";
import { techData } from "@/lib/techData";
import Icon from "@/components/ui/Icon";

export default function CtaBand() {
  const { cta } = techData;
  const [primary, secondary] = cta.buttons;

  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-card" data-reveal>
          <h2 id="cta-title" className="cta-title">
            {cta.title}
          </h2>
          <p className="cta-description">{cta.description}</p>
          <div className="cta-actions">
            <Link href={primary.href} className="btn btn-white btn-lg">
              {primary.text}
              <Icon name="arrowRight" className="btn-arrow" />
            </Link>
            <Link href={secondary.href} className="btn btn-outline btn-lg">
              {secondary.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
