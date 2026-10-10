import Link from "next/link";
import { techData } from "@/lib/techData";
import Brand from "@/components/ui/Brand";

export default function Footer() {
  const { footer } = techData;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Brand />
            <p>{footer.about.description}</p>
            <div className="social-links">
              {footer.about.social.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label={`${soc.label} (opens in a new tab)`}
                  dangerouslySetInnerHTML={
                    soc.iconSvg ? { __html: soc.iconSvg } : undefined
                  }
                >
                  {!soc.iconSvg ? soc.icon : null}
                </a>
              ))}
            </div>
          </div>

          {footer.links.map((col) => (
            <nav key={col.title} className="footer-section" aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul className="footer-links">
                {col.items.map((item) => (
                  <li key={item.text}>
                    <Link href={item.href}>{item.text}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>{footer.copyright}</p>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          Arrow Tech
        </div>
      </div>
    </footer>
  );
}
