import { programs } from "./data";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface ProgramsSectionProps {
  language: Language;
}

export default function ProgramsSection({
  language,
}: ProgramsSectionProps) {
  const t = getTranslations(language);

  return (
    <section className="section section-light" id="programs">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              ICBF
            </span>

            <h2>{t.programs.title}</h2>
          </div>
        </div>

        <div className="programs-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.id}>
              <img
                src={program.image}
                alt={program.title[language]}
              />

              <div className="program-card-content">
                <h3>{program.title[language]}</h3>

                <button type="button">
                  {language === "es"
                    ? "Conocer programa"
                    : "View program"}{" "}
                  →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="section-action">
          <button type="button" className="primary-button">
            {t.programs.more}
          </button>
        </div>
      </div>
    </section>
  );
}