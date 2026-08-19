"use client";

import { useState } from "react";
import { news } from "./data";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface NewsSectionProps {
  language: Language;
}

export default function NewsSection({
  language,
}: NewsSectionProps) {
  const [currentNews, setCurrentNews] = useState(0);

  const t = getTranslations(language);
  const selectedNews = news[currentNews];

  const previousNews = () => {
    setCurrentNews(
      (currentNews - 1 + news.length) % news.length
    );
  };

  const nextNews = () => {
    setCurrentNews((currentNews + 1) % news.length);
  };

  return (
    <section className="section" id="news">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">ICBF</span>
            <h2>{t.news.title}</h2>
          </div>

          <button type="button" className="outline-button">
            {t.news.viewMore}
          </button>
        </div>

        <div className="news-feature">
          <div className="news-image-wrapper">
            <img
              src={selectedNews.image}
              alt={selectedNews.title[language]}
              className="news-main-image"
            />

            <button
              type="button"
              className="news-arrow news-arrow-left"
              onClick={previousNews}
              aria-label={t.news.previous}
            >
              ‹
            </button>

            <button
              type="button"
              className="news-arrow news-arrow-right"
              onClick={nextNews}
              aria-label={t.news.next}
            >
              ›
            </button>
          </div>

          <div className="news-content">
            <div className="news-meta">
              <span className="news-category">
                {selectedNews.category[language]}
              </span>

              <span>
                {selectedNews.location[language]}
              </span>

              <span>
                {selectedNews.date[language]}
              </span>
            </div>

            <h3>{selectedNews.title[language]}</h3>

            <p>{selectedNews.description[language]}</p>

            <button type="button" className="primary-button">
              {t.news.readMore}
            </button>

            <label className="news-select-label">
              {t.news.select}

              <select
                value={selectedNews.id}
                onChange={(event) => {
                  const selectedId = Number(event.target.value);

                  const index = news.findIndex(
                    (item) => item.id === selectedId
                  );

                  if (index !== -1) {
                    setCurrentNews(index);
                  }
                }}
              >
                {news.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title[language]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="news-indicators">
          {news.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === currentNews ? "active" : ""}
              onClick={() => setCurrentNews(index)}
              aria-label={`Select news ${index + 1}`}
            />
          ))}
        </div>

        <div className="news-grid">
          {news.slice(2).map((item) => (
            <article className="news-card" key={item.id}>
              <div className="news-card-image">
                <img
                  src={item.image}
                  alt={item.title[language]}
                />

                <span>
                  {item.category[language]}
                </span>
              </div>

              <div className="news-card-body">
                <small>
                  {item.location[language]} · {item.date[language]}
                </small>

                <h3>{item.title[language]}</h3>

                <button type="button">
                  {t.news.readMore} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}