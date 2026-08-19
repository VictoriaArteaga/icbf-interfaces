import { getTranslations } from "./translations";
import { Language } from "./types";

interface FooterProps {
  language: Language;
}

export default function Footer({
  language,
}: FooterProps) {
  const t = getTranslations(language);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              ✋
            </div>

            <h2>{t.footer.institution}</h2>

            <p>{t.footer.address}</p>

            <p>
              <strong>{t.footer.schedule}</strong>
            </p>
          </div>

          <div className="footer-column">
            <h3>{t.footer.contact}</h3>

            <a href="#contact">
              +57 601 437 76 30
            </a>

            <a href="#contact">
              018000 91 80 80
            </a>

            <a href="#contact">
              Línea 141
            </a>
          </div>

          <div className="footer-column">
            <h3>
              {language === "es"
                ? "Información"
                : "Information"}
            </h3>

            <a href="#privacy">
              {t.footer.privacy}
            </a>

            <a href="#data">
              {t.footer.data}
            </a>

            <a href="#editorial">
              {t.footer.editorial}
            </a>
          </div>

          <div className="footer-column">
            <h3>
              {language === "es"
                ? "Síguenos"
                : "Follow us"}
            </h3>

            <div className="social-links">
              <a href="#facebook">Facebook</a>
              <a href="#instagram">Instagram</a>
              <a href="#youtube">YouTube</a>
              <a href="#x">X</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>🇨🇴 GOV.CO</span>

          <p>
            © 2026 {t.footer.rights}
          </p>

          <span>Colombia</span>
        </div>
      </div>
    </footer>
  );
}