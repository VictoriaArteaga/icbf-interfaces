"use client";

import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { getTranslations } from "./translations";
import { Language } from "./types";

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export default function Header({
  language,
  onLanguageChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = getTranslations(language);

  return (
    <header className="site-header">
      {/* Barra superior institucional */}
      <div className="government-bar">
        <div className="container government-content">
          <span>🇨🇴 GOV.CO</span>

          <button
            type="button"
            className="accessibility-button"
            aria-label="Accessibility options"
          >
            ♿ Accessibility
          </button>
        </div>
      </div>

      <div className="header-main container">
        <div className="brand-area">
          <div className="brand-symbol">✋</div>

          <div>
            <strong>BIENESTAR</strong>
            <span>FAMILIAR</span>
          </div>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
        >
          ☰
        </button>
      </div>

      <div className="navigation-container container">
        <nav className={menuOpen ? "main-navigation open" : "main-navigation"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            {t.navigation.home}
          </a>

          <a href="#institute" onClick={() => setMenuOpen(false)}>
            {t.navigation.institute}
          </a>

          <a href="#programs" onClick={() => setMenuOpen(false)}>
            {t.navigation.programs}
          </a>

          <a href="#transparency" onClick={() => setMenuOpen(false)}>
            {t.navigation.transparency}
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            {t.navigation.services}
          </a>

          <a href="#participate" onClick={() => setMenuOpen(false)}>
            {t.navigation.participate}
          </a>

          <a href="#hiring" onClick={() => setMenuOpen(false)}>
            {t.navigation.hiring}
          </a>

          <a href="#news" onClick={() => setMenuOpen(false)}>
            {t.navigation.news}
          </a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <input
              type="search"
              placeholder={t.search.placeholder}
              aria-label={t.search.placeholder}
            />

            <button
              type="button"
              aria-label={t.search.button}
            >
              🔍
            </button>
          </div>

          <LanguageSwitcher
            language={language}
            onChange={onLanguageChange}
          />
        </div>
      </div>
    </header>
  );
}