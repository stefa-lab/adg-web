"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const SERVICE_KEYS = [
  "gestion-minera",
  "contratistas-mineros",
  "alquiler-camionetas",
  "metalmecanica",
  "alquiler-equipos",
  "infraestructura",
];

// The truck icon is wide, so inside a square box it reads smaller than the
// rest. Scaling it visually keeps the header bar the same height as the other
// items, since transforms don't affect layout.
const ICON_SCALES: Record<string, string> = {
  "alquiler-camionetas": "scale-[2.04] mr-3",
};

export function ServicesSection() {
  const t = useTranslations("services");
  const [activeIndex, setActiveIndex] = useState(0);
  const activeKey = SERVICE_KEYS[activeIndex];
  const { ref, inView } = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        {/* Section title */}
        <div className={`mb-10 ${inView ? "animate-purpose-in" : "opacity-0"}`}>
          <h2 className="font-calibri text-3xl leading-none text-brand-navy sm:text-4xl">
            {t("overline")}
            <span className="block font-bold">{t("title")}</span>
          </h2>
        </div>

        {/* Two-column layout */}
        {/* Side by side only from lg: below that each half is too narrow for
            the 23px labels and the image + paragraph panel. */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          {/* Left: service list */}
          <div className="flex flex-col">
            {SERVICE_KEYS.map((key, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`group flex items-center justify-between border-b-2 border-brand-navy py-4 text-left transition-all duration-300 ${
                    inView ? "animate-purpose-in" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${0.06 + i * 0.06}s` }}
                >
                  <span
                    className={`text-[18px] uppercase tracking-normal transition-all duration-300 min-[420px]:text-[23px] ${
                      isActive
                        ? "font-sans font-extrabold text-[#2F6FB8]"
                        : "font-calibri font-bold text-brand-navy"
                    }`}
                  >
                    {t(`items.${key}.label`)}
                  </span>
                  {/* Chevron > (default) */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-5 w-5 transition-all duration-300 ${
                      isActive ? "hidden" : "block text-brand-navy"
                    }`}
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                  {/* Full arrow → (active) */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-6 w-6 transition-all duration-300 ${
                      isActive ? "block text-[#2F6FB8]" : "hidden"
                    }`}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* Right: detail panel */}
          <div
            key={activeKey}
            className={inView ? "animate-panel-in" : "opacity-0"}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-3 bg-[#E8ECF7] px-5 py-1.5">
              <h3
                className="font-bold uppercase leading-tight text-brand-navy"
                style={{ fontSize: "14px", letterSpacing: "0.03em" }}
              >
                {t(`items.${activeKey}.headline`)}
              </h3>
              <Image
                src={`/images/icons/services/${activeKey}.png`}
                alt=""
                aria-hidden
                width={64}
                height={64}
                quality={90}
                className={`h-8 w-8 shrink-0 object-contain ${
                  ICON_SCALES[activeKey] ?? ""
                }`}
              />
            </div>

            {/* Content */}
            <div className="mt-2 grid grid-cols-1 gap-5 bg-[#F2F4FA] p-5 min-[420px]:grid-cols-[2fr_3fr]">
              <Image
                src={`/images/home/services/${activeKey}.jpg`}
                alt={t(`items.${activeKey}.label`)}
                width={2000}
                height={2000}
                sizes="(max-width: 1024px) 40vw, 250px"
                quality={80}
                className="aspect-square w-full bg-brand-navy object-cover"
              />
              <p className="font-calibri text-[18px] leading-tight text-brand-navy">
                {t(`items.${activeKey}.description`)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
