export type Language = "es" | "en";

export interface Translation {
  es: string;
  en: string;
}

export interface NewsItem {
  id: number;
  category: Translation;
  location: Translation;
  date: Translation;
  title: Translation;
  description: Translation;
  image: string;
}

export interface ProgramItem {
  id: number;
  title: Translation;
  image: string;
}

export interface ServiceItem {
  id: number;
  title: Translation;
  description: Translation;
  icon: string;
}

export interface LinkItem {
  id: number;
  title: Translation;
  description: Translation;
  icon: string;
}