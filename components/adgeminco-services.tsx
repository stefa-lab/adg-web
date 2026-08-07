"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

type Service = {
  key: string;
  titleTop: string;
  titleBottom: string;
  tag: string;
  paragraphs: string[];
};

function ServiceBlock({ service }: { service: Service }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      id={service.key}
      // Deja espacio para el header fijo al llegar por un enlace directo.
      className="grid scroll-mt-28 gap-8 md:grid-cols-[2fr_3fr] md:items-start md:gap-12"
    >
      {/* Título y, debajo, la foto: llena el vacío que dejaba la columna
          izquierda frente al panel de texto, sin alargar el bloque. */}
      <div>
        <h3
          className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
            inView ? "animate-purpose-in" : "opacity-0"
          }`}
        >
          {service.titleTop}{" "}
          <span className="font-bold">{service.titleBottom}</span>
        </h3>

        <div
          className={`relative mt-6 aspect-[16/9] w-full overflow-hidden bg-brand-navy ${
            inView ? "animate-panel-in" : "opacity-0"
          }`}
          style={{ boxShadow: PHOTO_SHADOW, animationDelay: "0.2s" }}
        >
          <Image
            src={`/images/servicios/${service.key}.jpg`}
            alt={`${service.titleTop} ${service.titleBottom}`}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            quality={80}
            className="object-cover"
          />
        </div>
      </div>

      <div
        className={inView ? "animate-panel-in" : "opacity-0"}
        style={{ animationDelay: "0.12s" }}
      >
        {/* Pestaña con el titular, sobre una línea que cruza todo el panel */}
        <div className="flex items-end">
          <span className="border-b-2 border-[#2F6FB8] bg-brand-navy px-4 py-2 text-[13px] font-bold uppercase leading-none tracking-[0.08em] text-white">
            {service.tag}
          </span>
        </div>
        <div className="h-px w-full bg-[#2F6FB8]" />

        <div className="space-y-4 bg-[#F2F4FA] px-6 py-6">
          {service.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-calibri hyphens-auto text-justify text-[17px] leading-snug text-brand-navy"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdgemincoServices() {
  const t = useTranslations("pages.adgemincoServices");
  const items = t.raw("items") as Service[];
  const intro = useInView<HTMLDivElement>(0.3);

  return (
    <>
      {/* Intro */}
      <section className="bg-[#F2F4FA] px-6 py-16 sm:py-20">
        <div
          ref={intro.ref}
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center md:gap-16"
        >
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("intro.titleTop")}{" "}
            {/* En celular va todo en un renglón; desde sm vuelve a partirse en
                dos como está aprobado. El {" "} es necesario porque JSX se come
                el espacio entre un texto y el elemento de la línea siguiente. */}
            <span className="font-bold sm:block">{t("intro.titleBottom")}</span>
          </h2>
          <p
            className={`font-calibri hyphens-auto text-justify text-[17px] leading-snug text-brand-navy ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t("intro.body")}
          </p>
        </div>
      </section>

      {/* Un bloque por servicio */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-16 sm:space-y-20">
          {items.map((service) => (
            <ServiceBlock key={service.key} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
