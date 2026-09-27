import Link from "next/link";
import { techData } from "@/lib/techData";

export default function Footer() {
  const { footer } = techData;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-about">
            <h3>{footer.about.title}</h3>
            <p>{footer.about.description}</p>
            <div className="social-links">
              {footer.about.social.map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={soc.label}
                  dangerouslySetInnerHTML={
                    soc.iconSvg ? { __html: soc.iconSvg } : undefined
                  }
                >
                  {!soc.iconSvg ? soc.icon : null}
                </a>
              ))}
            </div>
          </div>

          {footer.links.map((col, idx) => (
            <div key={idx} className="footer-section">
              <h4>{col.title}</h4>
              <ul className="footer-links">
                {col.items.map((item, iIdx) => (
                  <li key={iIdx}>
                    <Link href={item.href}>{item.text}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
