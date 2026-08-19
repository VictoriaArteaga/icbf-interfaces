import { services } from "./data";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface CitizenServicesProps {
  language: Language;
}

export default function CitizenServices({
  language,
}: CitizenServicesProps) {
  const t = getTranslations(language);

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-heading centered">
          <div>
            <span className="section-kicker">ICBF</span>
            <h2>{t.services.title}</h2>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.id}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title[language]}</h3>

              <p>{service.description[language]}</p>

              <button type="button">
                {language === "es" ? "Ingresar" : "Enter"} →
              </button>
            </article>
          ))}
        </div>

        <div className="section-action">
          <button type="button" className="primary-button">
            {t.services.more}
          </button>
        </div>
      </div>
    </section>
  );
}