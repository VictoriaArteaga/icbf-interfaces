import { getTranslations } from "./translations";
import { Language } from "./types";

interface ContactSectionProps {
  language: Language;
}

export default function ContactSection({
  language,
}: ContactSectionProps) {
  const t = getTranslations(language);

  return (
    <section className="contact-section" id="institute">
      <div className="container">
        <div className="contact-grid">
          <article className="contact-card">
            <div className="contact-icon">141</div>

            <h3>{t.contact.line141}</h3>

            <p>{t.contact.line141Description}</p>

            <strong>141</strong>
          </article>

          <article className="contact-card">
            <div className="contact-icon">☎</div>

            <h3>{t.contact.nationalLine}</h3>

            <p>{t.contact.nationalDescription}</p>

            <strong>018000 91 80 80</strong>
          </article>

          <article className="contact-card">
            <div className="contact-icon">☎</div>

            <h3>{t.contact.phone}</h3>

            <p>{t.contact.phoneDescription}</p>

            <strong>+57 601 437 76 30</strong>
          </article>
        </div>

        <div className="institutional-grid">
          <article className="institutional-card">
            <span className="section-kicker">
              ICBF
            </span>

            <h2>{t.institutional.title}</h2>

            <p>{t.institutional.description}</p>

            <button type="button" className="primary-button">
              {t.institutional.button}
            </button>
          </article>

          <article className="institutional-card">
            <span className="section-kicker">
              ICBF
            </span>

            <h2>{t.attention.title}</h2>

            <p>{t.attention.description}</p>

            <button type="button" className="primary-button">
              {t.attention.button}
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}