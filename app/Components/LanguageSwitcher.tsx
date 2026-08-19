"use client";

import { Language } from "./types";

interface LanguageSwitcherProps {
  language: Language;
  onChange: (language: Language) => void;
}

export default function LanguageSwitcher({
  language,
  onChange,
}: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" aria-label="Language selector">
      <button
        type="button"
        className={language === "es" ? "active" : ""}
        onClick={() => onChange("es")}
        aria-pressed={language === "es"}
      >
        ES
      </button>

      <span>|</span>

      <button
        type="button"
        className={language === "en" ? "active" : ""}
        onClick={() => onChange("en")}
        aria-pressed={language === "en"}
      >
        EN
      </button>
    </div>
  );
}