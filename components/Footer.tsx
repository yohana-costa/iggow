import type { Settings } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionary";

type Props = { dict: Dictionary; settings: Settings; showCta?: boolean };

/** "Let's talk!" block + bottom bar, as in the Figma footer. */
export function Footer({ dict, settings, showCta = true }: Props) {
  return (
    <footer className="footer" id="contact">
      {showCta ? (
        <div className="footer-cta">
          <h2 className="footer-title">{dict.footer.title}</h2>
          <div className="footer-cta-row">
            <p className="footer-subtitle">{dict.footer.subtitle}</p>
            <a className="email-button" href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          </div>
        </div>
      ) : null}

      <div className="footer-rule" />

      <div className="footer-bar">
        <p className="footer-rights">{dict.footer.rights}</p>
        <p className="footer-location">{dict.footer.location}</p>
        <ul className="footer-socials">
          {settings.socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
