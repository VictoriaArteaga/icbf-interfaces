"use client";

import { useEffect, useState } from "react";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface HeroCarouselProps {
  language: Language;
}

const slides = [
  {
    id: 1,
    image: "/assets/hero-main.png",
  },
  {
    id: 2,
    image: "/assets/hero-main.png",
  },
  {
    id: 3,
    image: "/assets/hero-main.png",
  },
];

export default function HeroCarousel({
  language,
}: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const t = getTranslations(language);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="hero-container container">
        <div className="hero-image-wrapper">
          <img
            src={slides[currentSlide].image}
            alt={t.hero.title}
            className="hero-image"
          />

          <button
            type="button"
            className="hero-arrow hero-arrow-left"
            onClick={() =>
              setCurrentSlide(
                (currentSlide - 1 + slides.length) % slides.length
              )
            }
            aria-label="Previous slide"
          >
            ‹
          </button>

          <button
            type="button"
            className="hero-arrow hero-arrow-right"
            onClick={() =>
              setCurrentSlide(
                (currentSlide + 1) % slides.length
              )
            }
            aria-label="Next slide"
          >
            ›
          </button>

          <div className="hero-overlay">
            <p>{t.hero.title}</p>
            <span>{t.hero.subtitle}</span>

            <button type="button" className="primary-button">
              {t.hero.button}
            </button>
          </div>

          <div className="carousel-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={index === currentSlide ? "active" : ""}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}