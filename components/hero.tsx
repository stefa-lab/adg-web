"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Project = { name: string; location: string; featured?: boolean };

// `slug` matches the anchor id of that company's block on the services page.
const projectLogos = [
  {
    slug: "yanaquihua",
    gray: "/images/projects/yanaquihua-gray.png",
    color: "/images/projects/yanaquihua.png",
  },
  {
    slug: "orex",
    gray: "/images/projects/orex-gray.png",
    color: "/images/projects/orex.png",
  },
  {
    slug: "chalhuane",
    gray: "/images/projects/chalhuane-gray.png",
    color: "/images/projects/chalhuane.png",
  },
  {
    slug: "soledad",
    gray: "/images/projects/soledad-gray.png",
    color: "/images/projects/soledad.png",
  },
  {
    slug: "alicia",
    gray: "/images/projects/alicia-gray.png",
    color: "/images/projects/alicia.png",
  },
];

export function Hero() {
  const t = useTranslations("hero");
  const projects = t.raw("projects") as Project[];
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative z-10 bg-brand-navy">
      {/* Imagen principal de la portada: carga de inmediato y con prioridad. */}
      <Image
        src="/images/home/hero-cover.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={80}
        loading="eager"
        fetchPriority="high"
        className="object-cover object-center"
      />

      <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center sm:min-h-[480px] sm:translate-y-14">
        <span className="mt-3 text-[14px] font-medium lowercase leading-tight text-white/70 sm:text-[18px] lg:text-[22px]">
          {t("overline")}
        </span>
        <h1 className="mt-1 max-w-3xl text-[20px] font-bold uppercase leading-tight text-white sm:text-[26px] lg:text-[34px]">
          {t("title")}
        </h1>
        <Link
          href="/adgeminco"
          className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy shadow-md transition-all duration-150 hover:bg-slate-100 active:scale-95"
        >
          {t("cta")}
        </Link>
      </div>

      <div className="relative px-6 pb-10 sm:pb-0">
        <div className="mx-auto max-w-6xl sm:translate-y-1/2">
          <div
            // The five cards only fit side by side from ~1000px, so the strip
            // stays swipeable (and clipped) below lg. Letting it go
            // overflow-visible earlier pushed the whole page wide on tablets.
            className="snap-strip flex snap-x snap-mandatory gap-0 overflow-x-auto scroll-smooth rounded-2xl bg-white p-4 sm:p-6 lg:snap-none lg:overflow-x-visible"
            style={{
              boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
            }}
          >
            {projects.map((project, index) => (
              <div
                key={project.name}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative flex min-w-[150px] flex-1 snap-start flex-col items-center gap-0.5 px-3 py-4 text-center leading-none transition-all duration-300 sm:min-w-[170px] lg:hover:z-10 lg:hover:-mb-12 lg:hover:-mt-11 lg:hover:rounded-2xl lg:hover:bg-white lg:hover:pb-16 lg:hover:pt-10 lg:hover:shadow-2xl lg:hover:ring-1 lg:hover:ring-black/5 ${
                  index === 0 || index === projects.length - 1
                    ? "lg:hover:-mx-6 lg:hover:px-9"
                    : ""
                }`}
              >
                {index > 0 && (
                  <div
                    className={`absolute left-0 top-1/2 h-[52%] w-[3px] -translate-y-1/2 bg-brand-gray-border transition-opacity duration-300 ${
                      hovered === index || hovered === index - 1
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  />
                )}
                {/* Gray logo (desktop default; there is no hover on touch, so
                    phones and tablets show the colour version straight away) */}
                <Image
                  src={projectLogos[index].gray}
                  alt={project.name}
                  width={1334}
                  height={461}
                  quality={90}
                  className="hidden h-[100px] w-auto max-w-[200px] object-contain lg:block lg:group-hover:hidden"
                />
                {/* Color logo (hover) */}
                <Image
                  src={projectLogos[index].color}
                  alt={project.name}
                  width={1334}
                  height={461}
                  quality={90}
                  className="h-[100px] w-auto max-w-[200px] object-contain lg:hidden lg:group-hover:block"
                />
                <span className="text-[15px] font-bold uppercase leading-none text-brand-navy">
                  {project.name}
                </span>
                <span className="font-calibri text-[16px] font-bold leading-none text-brand-navy/70">
                  {project.location}
                </span>
                {/* Chevron link - appears on hover, jumps to this company on the services page */}
                <Link
                  href={`/soluciones/operaciones-y-proyectos#${projectLogos[index].slug}`}
                  aria-label={project.name}
                  className="mt-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#2F6FB8] text-white shadow-lg transition-all duration-300 hover:bg-brand-navy lg:absolute lg:bottom-5 lg:left-1/2 lg:mt-0 lg:h-8 lg:w-8 lg:-translate-x-1/2 lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
