"use client";

import { useState } from "react";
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
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/home/hero-cover.jpg')" }}
        aria-hidden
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
            className="flex gap-0 overflow-x-auto scroll-smooth rounded-2xl bg-white p-4 sm:overflow-x-visible sm:p-6"
            style={{
              boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
            }}
          >
            {projects.map((project, index) => (
              <div
                key={project.name}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative flex min-w-[150px] flex-1 flex-col items-center gap-0.5 px-3 py-4 text-center leading-none transition-all duration-300 hover:z-10 hover:-mb-12 hover:-mt-11 hover:rounded-2xl hover:bg-white hover:pb-16 hover:pt-10 hover:shadow-2xl hover:ring-1 hover:ring-black/5 sm:min-w-[170px] ${
                  index === 0 || index === projects.length - 1
                    ? "hover:-mx-6 hover:px-9"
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
                {/* Gray logo (default) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={projectLogos[index].gray}
                  alt={project.name}
                  className="h-[100px] w-auto max-w-[200px] object-contain group-hover:hidden"
                />
                {/* Color logo (hover) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={projectLogos[index].color}
                  alt={project.name}
                  className="hidden h-[100px] w-auto max-w-[200px] object-contain group-hover:block"
                />
                <span className="text-[15px] font-bold uppercase leading-none text-brand-navy">
                  {project.name}
                </span>
                <span className="font-calibri text-[16px] font-bold leading-none text-brand-navy/70">
                  {project.location}
                </span>
                {/* Chevron link - appears on hover, jumps to this company on the services page */}
                <Link
                  href={`/servicios#${projectLogos[index].slug}`}
                  aria-label={project.name}
                  className="absolute bottom-5 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[#2F6FB8] text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-brand-navy group-hover:opacity-100"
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
