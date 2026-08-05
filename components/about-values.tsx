"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

type Value = { title: string; paragraphs: string[] };

export function AboutValues() {
  const t = useTranslations("pages.about.values");
  const items = t.raw("items") as Value[];
  const { ref, inView } = useInView<HTMLElement>(0.15);

  return (
    <section ref={ref} className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2
          className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
            inView ? "animate-purpose-in" : "opacity-0"
          }`}
        >
          {t("titleTop")}
          <span className="block font-bold">{t("titleBottom")}</span>
        </h2>

        {/* Six columns so the last row of two sits offset under the first. */}
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
          {items.map((item, i) => (
            <article
              key={item.title}
              className={`border-t-[3px] border-[#2F6FB8] bg-white px-6 pb-9 pt-7 sm:px-7 lg:col-span-2 lg:max-w-[260px] ${
                i === 3 ? "lg:col-start-2" : ""
              } ${inView ? "animate-panel-in" : "opacity-0"}`}
              style={{
                boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
                animationDelay: `${0.1 + i * 0.09}s`,
              }}
            >
              {/* Capped so every card's title breaks onto two lines. */}
              <h3 className="max-w-[180px] text-[18px] font-bold uppercase leading-tight text-[#2F6FB8]">
                {item.title}
              </h3>
              <div className="mt-5 space-y-4">
                {item.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="font-calibri text-[15px] leading-relaxed text-brand-navy"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
