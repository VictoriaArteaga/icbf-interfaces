import { getTranslations } from "./translations";
import { Language } from "./types";

interface WellbeingSectionProps {
  language: Language;
}

export default function WellbeingSection({
  language,
}: WellbeingSectionProps) {
  const t = getTranslations(language);

  return (
    <section className="section">
      <div className="container">
        <div className="two-column-layout">
          <div className="wellbeing-card">
            <div className="section-heading">
              <div>
                <span className="section-kicker">
                  ICBF
                </span>

                <h2>{t.wellbeing.title}</h2>
              </div>
            </div>

            <div className="wellbeing-image">
              <img
                src="/assets/news-secondary.png"
                alt={t.wellbeing.title}
              />
            </div>

            <p>
              {language === "es"
                ? "Encuentra información, actividades y recursos para fortalecer el bienestar familiar y comunitario."
                : "Find information, activities and resources to strengthen family and community well-being."}
            </p>

            <button type="button" className="outline-button">
              {t.wellbeing.more}
            </button>
          </div>

          <div className="warning-card">
            <div className="warning-icon">!</div>

            <h2>{t.wellbeing.warning}</h2>

            <div className="video-placeholder">
              <div className="video-play">▶</div>

              <span>
                {language === "es"
                  ? "Video institucional"
                  : "Institutional video"}
              </span>
            </div>

            <button type="button" className="primary-button">
              {language === "es"
                ? "Ir al canal ICBF"
                : "Go to ICBF channel"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}