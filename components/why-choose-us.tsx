"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Step = { label: string; paragraphs: string[] };

const stepImages = [
  "/images/home/operaciones-mineras.jpg",
  "/images/home/gestion-de-excelencia.jpg",
  "/images/home/trayectoria-en-el-tiempo.jpg",
];

export function WhyChooseUs() {
  const t = useTranslations("whyChooseUs");
  const steps = t.raw("steps") as Step[];
  const [active, setActive] = useState(1);

  return (
    <section className="font-calibri mx-auto max-w-5xl px-6 pb-20 pt-36 sm:pt-48">
      <h2 className="text-center text-3xl text-brand-navy sm:text-4xl">
        {t("titlePrefix")}{" "}
        <span className="font-bold">{t("titleHighlight")}</span>?
      </h2>

      <div className="mx-auto mt-10 max-w-2xl">
        <div className="flex">
          {steps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              onClick={() => setActive(index)}
              className="font-calibri flex-1 text-center text-[16px] font-semibold leading-snug transition-colors"
            >
              <span className="text-brand-navy">{step.label}</span>
            </button>
          ))}
        </div>
        <div className="relative mt-3 h-7">
          <div
            className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-slate-200"
            style={{
              left: `${(0.5 / steps.length) * 100}%`,
              right: `${(0.5 / steps.length) * 100}%`,
            }}
          />
          <div className="relative flex">
            {steps.map((step, index) => (
              <div
                key={step.label}
                className="flex flex-1 items-center justify-center"
              >
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={step.label}
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    index === active ? "bg-white" : "bg-slate-300/40"
                  }`}
                  style={{
                    boxShadow:
                      index === active
                        ? "0 0 7.6px rgba(55, 108, 180, 0.4)"
                        : "none",
                  }}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      index === active ? "bg-brand-navy" : "bg-slate-300"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        key={active}
        className="mt-14 grid gap-10 sm:grid-cols-2 sm:items-center sm:gap-16"
      >
        <div
          className="animate-panel-in overflow-hidden bg-slate-100"
          style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={stepImages[active]}
            alt={steps[active].label}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>
        <div className="space-y-4 text-[18px] text-brand-navy">
          {steps[active].paragraphs.map((paragraph, i) => (
            <p
              key={paragraph}
              className="animate-panel-in"
              style={{ animationDelay: `${0.18 + i * 0.12}s` }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
