"use client";

import { useState } from "react";

type Language = "es" | "en";

interface NewsItem {
  id: number;
  date: string;
  location: string;
  title: {
    es: string;
    en: string;
  };
  image: string;
  category: string;
}

interface ProgramItem {
  title: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  image: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    date: "11 August 2026",
    location: "Bogotá D.C.",
    title: {
      es: "Bienestar Familiar activa estrategia de búsqueda y protección de niñas, niños y adolescentes tras el sismo",
      en: "Family Welfare activates search and protection strategy for children and adolescents after the earthquake",
    },
    image: "/news-1.jpg",
    category: "National",
  },
  {
    id: 2,
    date: "11 August 2026",
    location: "Bogotá D.C.",
    title: {
      es: "Bienestar Familiar lamenta la pérdida de vidas ocasionada por el sismo",
      en: "Family Welfare regrets the loss of lives caused by the earthquake",
    },
    image: "/news-2.jpg",
    category: "National",
  },
  {
    id: 3,
    date: "14 August 2026",
    location: "Meta, Villavicencio",
    title: {
      es: "Comunicado a la opinión pública",
      en: "Statement to the public",
    },
    image: "/regional-meta.jpg",
    category: "Regional",
  },
  {
    id: 4,
    date: "11 August 2026",
    location: "Mitú, Vaupés",
    title: {
      es: "En Vaupés se cierra estrategia «Niñeces hablan de paz y del trabajo infantil»",
      en: "The strategy 'Children speak about peace and child labor' concludes in Vaupés",
    },
    image: "/regional-vaupes.jpg",
    category: "Regional",
  },
];

const programs: ProgramItem[] = [
  {
    title: {
      es: "Primera Infancia",
      en: "Early Childhood",
    },
    description: {
      es: "Programas orientados al desarrollo integral de niñas y niños.",
      en: "Programs focused on the comprehensive development of children.",
    },
    image: "/program-primera-infancia.jpg",
  },
  {
    title: {
      es: "Infancia y Adolescencia",
      en: "Childhood and Adolescence",
    },
    description: {
      es: "Estrategias para garantizar los derechos de niñas, niños y adolescentes.",
      en: "Strategies to guarantee the rights of children and adolescents.",
    },
    image: "/program-infancia-adolescencia.jpg",
  },
  {
    title: {
      es: "Protección Especial",
      en: "Special Protection",
    },
    description: {
      es: "Atención especializada para población que requiere protección.",
      en: "Specialized support for people who require protection.",
    },
    image: "/program-proteccion-especial.jpg",
  },
  {
    title: {
      es: "Nutrición",
      en: "Nutrition",
    },
    description: {
      es: "Acciones para promover una alimentación adecuada y saludable.",
      en: "Actions to promote adequate and healthy nutrition.",
    },
    image: "/program-nutricion.jpg",
  },
  {
    title: {
      es: "Familias y Comunidades",
      en: "Families and Communities",
    },
    description: {
      es: "Programas para fortalecer las familias y las comunidades.",
      en: "Programs designed to strengthen families and communities.",
    },
    image: "/program-familias-comunidades.jpg",
  },
  {
    title: {
      es: "Sistema Nacional de Bienestar Familiar",
      en: "National Family Welfare System",
    },
    description: {
      es: "Articulación de entidades para garantizar el bienestar familiar.",
      en: "Coordination of institutions to guarantee family welfare.",
    },
    image: "/program-sistema-bienestar.jpg",
  },
];

export default function ICBFHome() {
  const [language, setLanguage] = useState<Language>("es");
  const [selectedNews, setSelectedNews] = useState(0);
  const [search, setSearch] = useState("");

  const text = {
    es: {
      home: "Inicio",
      institute: "El Instituto",
      programs: "Programas y Estrategias",
      transparency: "Transparencia y Acceso a la Información Pública",
      services: "Atención y Servicios a la Ciudadanía",
      participate: "Participa",
      hiring: "Contratación",
      news: "Noticias",
      search: "Buscar en el sitio",
      accessibility: "Accesibilidad",
      heroTitle: "Bienestar Familiar trabaja por las familias de Colombia",
      heroButton: "Conoce más",
      latestNews: "Últimas Noticias",
      national: "Nacional",
      regional: "Regional",
      viewNews: "Ver noticia",
      onlineServices: "Atención en línea a la ciudadanía",
      chat: "Chat ICBF",
      videoCall: "Videollamada",
      phone: "Llamada en línea",
      requests: "Solicitudes y PQRS",
      procedures: "Ventanilla de trámites y servicios",
      moreServices: "Más servicios a la ciudadanía",
      institutionalAgenda: "Agenda Institucional",
      moreEvents: "Más eventos",
      programsTitle: "Programas y Estrategias",
      morePrograms: "Consultar más programas",
      usefulLinks: "Enlaces de interés",
      moreLinks: "Consultar más enlaces",
      attentionLines: "Líneas de Atención",
      protectionLine: "Línea 141",
      nationalLine: "Línea gratuita nacional ICBF",
      switchLanguage: "English",
      offer: "Oferta Institucional",
      points: "Puntos de Atención",
      consultOffer: "Consultar oferta",
      consultPoints: "Consultar datos de contacto",
      footerDescription:
        "Instituto Colombiano de Bienestar Familiar. Trabajamos por el desarrollo integral de niñas, niños, adolescentes y las familias de Colombia.",
      privacy: "Política de Privacidad",
      terms: "Términos y condiciones",
      sitemap: "Mapa del sitio",
    },

    en: {
      home: "Home",
      institute: "The Institute",
      programs: "Programs and Strategies",
      transparency: "Transparency and Access to Public Information",
      services: "Citizen Services",
      participate: "Participate",
      hiring: "Procurement",
      news: "News",
      search: "Search the website",
      accessibility: "Accessibility",
      heroTitle: "Family Welfare works for Colombian families",
      heroButton: "Learn more",
      latestNews: "Latest News",
      national: "National",
      regional: "Regional",
      viewNews: "Read news",
      onlineServices: "Online Citizen Services",
      chat: "ICBF Chat",
      videoCall: "Video Call",
      phone: "Online Call",
      requests: "Requests and Complaints",
      procedures: "Procedures and Services",
      moreServices: "More citizen services",
      institutionalAgenda: "Institutional Agenda",
      moreEvents: "More events",
      programsTitle: "Programs and Strategies",
      morePrograms: "View more programs",
      usefulLinks: "Useful Links",
      moreLinks: "View more links",
      attentionLines: "Contact Lines",
      protectionLine: "Line 141",
      nationalLine: "ICBF National Toll-Free Line",
      switchLanguage: "Español",
      offer: "Institutional Services",
      points: "Service Points",
      consultOffer: "View services",
      consultPoints: "View contact information",
      footerDescription:
        "Colombian Family Welfare Institute. We work for the comprehensive development of children, adolescents and Colombian families.",
      privacy: "Privacy Policy",
      terms: "Terms and Conditions",
      sitemap: "Site Map",
    },
  };

  const currentText = text[language];
  const currentNews = newsItems[selectedNews];

  // Cambia el idioma de toda la página.
  const changeLanguage = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  // Cambia la noticia principal mediante los controles del carrusel.
  const changeNews = (direction: "next" | "previous") => {
    if (direction === "next") {
      setSelectedNews((current) => (current + 1) % newsItems.length);
    } else {
      setSelectedNews(
        (current) =>
          (current - 1 + newsItems.length) % newsItems.length
      );
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Barra superior institucional */}
      <div className="bg-[#2f65c5] text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2 text-sm">
          <span className="font-semibold">🇨🇴 GOV.CO</span>

          <button
            type="button"
            className="rounded-md bg-white/15 px-4 py-1.5 transition hover:bg-white/25"
          >
            ♿ {currentText.accessibility}
          </button>
        </div>
      </div>

      {/* Encabezado principal */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="flex flex-col gap-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
                <img src="/icbfLogo.png" alt="ICBF Logo" className="h-16 w-16 object-contain" />
              </div>

              <div>
                <p className="text-lg font-bold text-slate-800">
                  BIENESTAR
                </p>
                <p className="text-lg font-bold text-slate-800">
                  FAMILIAR
                </p>
                <p className="text-xs text-slate-500">ICBF</p>
              </div>
            </div>

            {/* Herramientas del encabezado */}
            <div className="flex flex-col gap-4 lg:items-end">
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={changeLanguage}
                  className="rounded-full border border-[#2f65c5] px-4 py-2 text-sm font-medium text-[#2f65c5] transition hover:bg-[#2f65c5] hover:text-white"
                >
                  🌐 {currentText.switchLanguage}
                </button>

                <button
                  type="button"
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm transition hover:bg-slate-100"
                >
                  ♿ {currentText.accessibility}
                </button>
              </div>

              {/* Buscador más ancho para evitar que el texto quede oculto */}
              <div className="flex w-full max-w-[520px] overflow-hidden rounded-full border border-slate-300 bg-white shadow-sm">
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={currentText.search}
                  className="min-w-0 flex-1 px-5 py-3 text-sm outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  className="bg-[#2f65c5] px-6 text-white transition hover:bg-[#2454a8]"
                  aria-label={currentText.search}
                >
                  🔍
                </button>
              </div>
            </div>
          </div>

          {/* Navegación */}
          <nav className="overflow-x-auto">
            <ul className="flex min-w-max items-center gap-2 pb-4">
              {[
                currentText.home,
                currentText.institute,
                currentText.programs,
                currentText.transparency,
                currentText.services,
                currentText.participate,
                currentText.hiring,
                currentText.news,
              ].map((item, index) => (
                <li key={item}>
                  <button
                    type="button"
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                      index === 0
                        ? "bg-[#2f65c5] text-white"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#2f65c5]"
                    }`}
                  >
                    {item}
                    {index !== 0 && index !== 7 && (
                      <span className="ml-2 text-xs">▾</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* Banner principal */}
        <section className="mx-auto max-w-[1440px] px-6 py-8">
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-gradient-to-r from-[#174f9d] via-[#2f65c5] to-[#3aa56b] shadow-lg">
            <div className="absolute inset-0 opacity-20">
              <div className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,white,transparent_35%)]" />
            </div>

            <div className="relative z-10 flex min-h-[360px] items-center px-8 py-12 md:px-14 lg:w-2/3">
              <div>
                <span className="mb-5 inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white">
                  ICBF • Bienestar Familiar
                </span>

                <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
                  {currentText.heroTitle}
                </h1>

                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                  {currentText.footerDescription}
                </p>

                <button
                  type="button"
                  className="mt-8 rounded-full bg-white px-7 py-3 font-semibold text-[#2459ad] shadow transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {currentText.heroButton} →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Noticias */}
        <section className="mx-auto max-w-[1440px] px-6 py-10">
          <div className="mb-8 flex flex-col gap-3 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2f65c5]">
                ICBF
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-800">
                {currentText.latestNews}
              </h2>
            </div>

            {/* Selector de noticias */}
            <select
              value={selectedNews}
              onChange={(event) =>
                setSelectedNews(Number(event.target.value))
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2f65c5]"
            >
              {newsItems.map((item, index) => (
                <option key={item.id} value={index}>
                  {item.title[language]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            {/* Imagen de la noticia */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow">
              <img
                src={currentNews.image}
                alt={currentNews.title[language]}
                className="h-[360px] w-full object-cover transition duration-500"
              />

              <button
                type="button"
                onClick={() => changeNews("previous")}
                className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl text-white transition hover:bg-black/70"
                aria-label="Previous news"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => changeNews("next")}
                className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl text-white transition hover:bg-black/70"
                aria-label="Next news"
              >
                ›
              </button>

              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                {newsItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedNews(index)}
                    className={`h-3 w-3 rounded-full transition ${
                      selectedNews === index
                        ? "w-8 bg-white"
                        : "bg-white/50"
                    }`}
                    aria-label={`News ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Información de la noticia */}
            <article className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  {currentNews.category === "Regional"
                    ? currentText.regional
                    : currentText.national}
                </span>

                <span className="text-sm text-slate-500">
                  {currentNews.location} · {currentNews.date}
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-tight text-slate-800 md:text-3xl">
                {currentNews.title[language]}
              </h3>

              <button
                type="button"
                className="mt-8 w-fit rounded-full bg-[#2f65c5] px-6 py-3 font-semibold text-white transition hover:bg-[#2454a8]"
              >
                {currentText.viewNews} →
              </button>
            </article>
          </div>
        </section>

        {/* Servicios */}
        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-[1440px] px-6">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2f65c5]">
                {currentText.services}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                {currentText.onlineServices}
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["💬", currentText.chat],
                ["📹", currentText.videoCall],
                ["📞", currentText.phone],
                ["📝", currentText.requests],
                ["🛎️", currentText.procedures],
              ].map(([icon, title]) => (
                <button
                  key={title}
                  type="button"
                  className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#2f65c5] hover:shadow-md"
                >
                  <span className="text-3xl">{icon}</span>

                  <h3 className="mt-4 font-semibold text-slate-800 group-hover:text-[#2f65c5]">
                    {title}
                  </h3>

                  <span className="mt-4 inline-block text-sm font-medium text-[#2f65c5]">
                    →
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                className="rounded-full bg-[#2f65c5] px-7 py-3 font-semibold text-white transition hover:bg-[#2454a8]"
              >
                {currentText.moreServices}
              </button>
            </div>
          </div>
        </section>

        {/* Media Gallery */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-[1440px] px-6">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2f65c5]">
                ICBF
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                Wellbeing Activities
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="flex flex-col gap-4">
                {[
                  {
                    id: 1,
                    src: "/images1.png",
                    date: "Aug 11, 2026",
                    title: "Search and protection strategy",
                  },
                  {
                    id: 2,
                    src: "/images2.png",
                    date: "Aug 14, 2026",
                    title: "Public statement",
                  },
                  {
                    id: 3,
                    src: "/images3.jpg",
                    date: "Aug 6, 2026",
                    title: "Violence prevention graduation",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex cursor-pointer gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#2f65c5] hover:shadow-md"
                  >
                    <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-center">
                      <span className="text-sm font-semibold text-[#2f65c5]">
                        {item.date}
                      </span>

                      <h3 className="mt-1 font-semibold text-slate-800">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src="/video1.png"
                    alt="Video capture"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f65c5] text-white">
                    ▶
                  </span>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Watch Video
                    </h3>

                    <p className="text-sm text-slate-500">
                      Latest institutional video
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programas */}
        <section className="mx-auto max-w-[1440px] px-6 py-12">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2f65c5]">
                ICBF
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                {currentText.programsTitle}
              </h2>
            </div>

            <button
              type="button"
              className="w-fit rounded-full border border-[#2f65c5] px-5 py-2.5 font-semibold text-[#2f65c5] transition hover:bg-[#2f65c5] hover:text-white"
            >
              {currentText.morePrograms}
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.title.es}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img
                    src={program.image}
                    alt={program.title[language]}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800">
                    {program.title[language]}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {program.description[language]}
                  </p>

                  <button
                    type="button"
                    className="mt-5 font-semibold text-[#2f65c5] hover:underline"
                  >
                    {currentText.viewNews} →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Agenda y enlaces */}
        <section className="bg-slate-50 py-12">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-2">
            {/* Agenda */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold">
                  {currentText.institutionalAgenda}
                </h2>
              </div>

              <div className="flex gap-6">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-[#2f65c5]">
                    30
                  </span>
                  <span className="text-sm text-slate-500">Aug</span>
                </div>

                <div className="border-l border-slate-200 pl-6">
                  <span className="text-sm font-semibold text-[#2f65c5]">
                    Public event
                  </span>

                  <h3 className="mt-2 text-lg font-semibold">
                    {language === "es"
                      ? "Mesas Públicas y participación ciudadana"
                      : "Public meetings and citizen participation"}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {language === "es"
                      ? "Regional Amazonas"
                      : "Amazonas Regional Office"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-7 rounded-full border border-[#2f65c5] px-5 py-2 text-sm font-semibold text-[#2f65c5]"
              >
                {currentText.moreEvents}
              </button>
            </div>

            {/* Enlaces */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold">
                  {currentText.usefulLinks}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Transparency",
                  "Participation",
                  "Accountability",
                  "Open Data",
                  "Institutional Regulations",
                  "Innovation",
                ].map((link) => (
                  <button
                    type="button"
                    key={link}
                    className="rounded-xl border border-slate-200 p-4 text-left font-medium transition hover:border-[#2f65c5] hover:text-[#2f65c5]"
                  >
                    {language === "es"
                      ? {
                          Transparency: "Transparencia",
                          Participation: "Participación",
                          Accountability: "Rendición de cuentas",
                          "Open Data": "Datos abiertos",
                          "Institutional Regulations":
                            "Normativa institucional",
                          Innovation: "Innovación",
                        }[link]
                      : link}
                    <span className="float-right">→</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="mt-7 rounded-full bg-[#2f65c5] px-5 py-2.5 text-sm font-semibold text-white"
              >
                {currentText.moreLinks}
              </button>
            </div>
          </div>
        </section>

        {/* Líneas de atención */}
        <section className="mx-auto max-w-[1440px] px-6 py-12">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#2f65c5]">
              ICBF
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {currentText.attentionLines}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-7 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                💬
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {currentText.protectionLine}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {language === "es"
                  ? "Línea gratuita nacional para protección, emergencia y orientación. Disponible las 24 horas."
                  : "National toll-free line for protection, emergencies and guidance. Available 24 hours a day."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                📞
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {currentText.nationalLine}
              </h3>

              <p className="mt-3 text-2xl font-bold text-[#2f65c5]">
                018000 91 80 80
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                🏢
              </div>

              <h3 className="mt-5 text-xl font-bold">PBX</h3>

              <p className="mt-3 text-2xl font-bold text-[#2f65c5]">
                +57 601 437 76 30
              </p>
            </div>
          </div>
        </section>

        {/* Oferta institucional */}
        <section className="bg-[#f3f7fc] py-12">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold">
                {currentText.offer}
              </h2>

              <p className="mt-3 text-slate-600">
                {language === "es"
                  ? "Consulta información de trámites, programas y servicios de bienestar."
                  : "Find information about procedures, programs and family welfare services."}
              </p>

              <button
                type="button"
                className="mt-6 rounded-full bg-[#2f65c5] px-6 py-3 font-semibold text-white"
              >
                {currentText.consultOffer}
              </button>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold">
                {currentText.points}
              </h2>

              <p className="mt-3 text-slate-600">
                {language === "es"
                  ? "Consulta las direcciones regionales y centros zonales para atención y orientación."
                  : "Find regional offices and local centers for assistance and guidance."}
              </p>

              <button
                type="button"
                className="mt-6 rounded-full bg-[#2f65c5] px-6 py-3 font-semibold text-white"
              >
                {currentText.consultPoints}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#2860bd] text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl">
                  🌿
                </div>

                <div>
                  <p className="font-bold">INSTITUTO COLOMBIANO</p>
                  <p className="font-bold">DE BIENESTAR FAMILIAR</p>
                </div>
              </div>

              <p className="mt-6 max-w-xl leading-7 text-white/85">
                {currentText.footerDescription}
              </p>
            </div>

            <div>
              <h3 className="font-bold">
                {currentText.services}
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>{currentText.chat}</li>
                <li>{currentText.requests}</li>
                <li>{currentText.procedures}</li>
                <li>{currentText.points}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">
                {currentText.usefulLinks}
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>{currentText.privacy}</li>
                <li>{currentText.terms}</li>
                <li>{currentText.sitemap}</li>
                <li>{currentText.transparency}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/20 pt-6 text-sm text-white/70">
            © 2026 ICBF · GOV.CO · Colombia
          </div>
        </div>
      </footer>
    </div>
  );
}