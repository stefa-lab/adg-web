"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

export function AboutContent() {
  const t = useTranslations("pages.about");
  const paragraphs = t.raw("whoWeAre.paragraphs") as string[];

  const whoWeAre = useInView<HTMLElement>(0.25);
  const mission = useInView<HTMLDivElement>(0.25);
  const vision = useInView<HTMLDivElement>(0.25);

  return (
    <div className="bg-white">
      {/* ═══ Quienes Somos ═══ */}
      <section
        ref={whoWeAre.ref}
        className="bg-white px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              whoWeAre.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("whoWeAre.titleTop")}{" "}
            {/* En celular va todo en un renglón; desde sm vuelve a partirse en
                dos como está aprobado. El {" "} es necesario porque JSX se come
                el espacio entre un texto y el elemento de la línea siguiente. */}
            <span className="font-bold sm:block">
              {t("whoWeAre.titleBottom")}
            </span>
          </h2>

          <div className="flex flex-col gap-4">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className={`font-calibri text-[18px] leading-snug text-brand-navy ${
                  whoWeAre.inView ? "animate-purpose-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.08 + i * 0.08}s` }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Misión & Visión ═══ */}
      <section className="bg-[#F2F4FA] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-16 sm:space-y-20">
          {/* Misión */}
          <div
            ref={mission.ref}
            className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
          >
            <div
              className={
                mission.inView ? "animate-panel-in" : "opacity-0"
              }
            >
              <h3 className="font-calibri text-3xl leading-none text-brand-navy sm:text-4xl">
                {t("mission.title")}
              </h3>
              <p className="font-calibri mt-4 max-w-md text-[18px] leading-snug text-brand-navy">
                {t("mission.body")}
              </p>
            </div>
            <div
              className={`relative h-[300px] overflow-hidden sm:h-[340px] ${
                mission.inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{ boxShadow: PHOTO_SHADOW, animationDelay: "0.14s" }}
            >
              <Image
                src="/images/about/mission.jpg"
                alt={t("mission.title")}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
                className="object-cover"
              />
            </div>
          </div>

          {/* Visión */}
          <div
            ref={vision.ref}
            className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
          >
            <div
              className={`relative order-2 h-[300px] overflow-hidden sm:h-[340px] md:order-1 ${
                vision.inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{ boxShadow: PHOTO_SHADOW }}
            >
              <Image
                src="/images/about/vision.jpg"
                alt={t("vision.title")}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
                className="object-cover"
              />
            </div>
            <div
              className={`order-1 md:order-2 ${
                vision.inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{ animationDelay: "0.14s" }}
            >
              <h3 className="font-calibri text-3xl leading-none text-brand-navy sm:text-4xl">
                {t("vision.title")}
              </h3>
              <p className="font-calibri mt-4 max-w-md text-[18px] leading-snug text-brand-navy">
                {t("vision.body")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
