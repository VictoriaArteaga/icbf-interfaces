import { usefulLinks } from "./data";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface LinksSectionProps {
  language: Language;
}

export default function LinksSection({
  language,
}: LinksSectionProps) {
  const t = getTranslations(language);

  return (
    <section className="section" id="transparency">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              ICBF
            </span>

            <h2>{t.links.title}</h2>
          </div>

          <button type="button" className="outline-button">
            {t.links.more}
          </button>
        </div>

        <div className="links-grid">
          {usefulLinks.map((link) => (
            <article className="link-card" key={link.id}>
              <div className="link-icon">
                {link.icon}
              </div>

              <div>
                <h3>{link.title[language]}</h3>

                <p>{link.description[language]}</p>
              </div>

              <button
                type="button"
                aria-label={link.title[language]}
              >
                →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}