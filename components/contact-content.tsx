"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const OFFICE_QUERY = "C. Fermin Tanguis 145, La Victoria 15034, Lima, Peru";

/** La sombra que usa todo el sitio: paneles de Proveedores, mapa, convocatorias. */
const SOMBRA = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

type Oficina = {
  name: string;
  lines: string[];
  city: string;
};

/**
 * Caja de oficina. Cerrada muestra solo el nombre; al pulsar el "+" se
 * despliega la dirección. Cada una se abre por su cuenta, así que se pueden
 * tener las tres abiertas a la vez.
 */
function CajaOficina({
  oficina,
  marca,
  retraso,
  visible,
}: {
  oficina: Oficina;
  marca: string;
  retraso: number;
  visible: boolean;
}) {
  const [abierta, setAbierta] = useState(false);
  const idPanel = `oficina-${oficina.name.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div
      className={`border-t-[3px] border-[#2F6FB8] bg-white transition-colors duration-200 hover:bg-[#F2F4FA] ${
        visible ? "animate-panel-in" : "opacity-0"
      }`}
      style={{ animationDelay: `${retraso}s`, boxShadow: SOMBRA }}
    >
      <button
        type="button"
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
        aria-controls={idPanel}
        className="flex w-full cursor-pointer items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <span>
          <span className="block text-[22px] uppercase leading-none tracking-[0.06em] text-brand-navy">
            {marca}
          </span>
          <span className="font-calibri mt-1 block text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-brand-navy">
            {oficina.name}
          </span>
        </span>

        {/* El "+" gira hasta convertirse en aspa cuando la caja está abierta:
            sin eso no hay forma de saber a simple vista cuáles están desplegadas. */}
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className={`mt-1 h-4 w-4 shrink-0 text-brand-navy transition-transform duration-300 ease-out motion-reduce:transition-none ${
            abierta ? "rotate-45" : ""
          }`}
        >
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {/* El panel se queda siempre en el DOM y lo que se anima es su alto, de
          0fr a 1fr. Es la única forma de que crezca con suavidad sin saber de
          antemano cuánto mide la dirección: con `display` o quitándolo del DOM
          el salto es seco, que es lo que se veía antes. */}
      <div
        id={idPanel}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          abierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`px-6 pb-6 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              abierta ? "opacity-100 delay-100" : "opacity-0"
            }`}
          >
            <p className="font-calibri text-[16px] leading-snug text-brand-navy">
              {oficina.lines.map((linea) => (
                <span key={linea} className="block">
                  {linea}
                </span>
              ))}
            </p>
            {/* La ciudad va separada del resto, como en el diseño. */}
            <p className="font-calibri mt-4 text-[16px] leading-snug text-brand-navy">
              {oficina.city}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactContent() {
  const t = useTranslations("pages.contact");
  const intro = useInView<HTMLDivElement>(0.2);
  const map = useInView<HTMLElement>(0.2);
  const oficinas = t.raw("offices") as Oficina[];

  return (
    <>
      <section className="bg-white px-6 py-16 sm:py-20">
        <div ref={intro.ref} className="mx-auto max-w-5xl">
          {/* El párrafo se centra con la altura del título en vez de arrancar arriba.
              En celular no aplica: ahí van uno debajo del otro. */}
          <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
            <h2
              className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
                intro.inView ? "animate-purpose-in" : "opacity-0"
              }`}
            >
              {t("titleTop")}{" "}
              {/* En celular va en un renglón; desde sm se parte en dos, igual
                  que los títulos del resto del sitio. */}
              <span className="font-bold sm:block">{t("titleBottom")}</span>
            </h2>
            <p
              className={`font-calibri text-[18px] leading-snug text-brand-navy ${
                intro.inView ? "animate-purpose-in" : "opacity-0"
              }`}
              style={{ animationDelay: "0.08s" }}
            >
              {t("intro")}
            </p>
          </div>

          {/* items-start evita que al abrir una caja las otras dos crezcan vacías
              para igualar la altura de la fila. */}
          <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
            {oficinas.map((oficina, i) => (
              <CajaOficina
                key={oficina.name}
                oficina={oficina}
                marca={t("brand")}
                retraso={0.16 + i * 0.08}
                visible={intro.inView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section ref={map.ref} className="bg-white px-6 pb-16 sm:pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            className={`font-calibri text-[25px] font-bold text-[#2F6FB8] ${
              map.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("mapTitle")}
          </h2>
          <p
            className={`font-calibri mx-auto mt-2 max-w-lg text-[18px] leading-snug text-brand-navy ${
              map.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.08s" }}
          >
            {t("mapDescription")}
          </p>
          <div
            className={`mt-8 overflow-hidden rounded-2xl ${
              map.inView ? "animate-panel-in" : "opacity-0"
            }`}
            style={{
              boxShadow: SOMBRA,
              animationDelay: "0.16s",
            }}
          >
            <iframe
              title={t("mapTitle")}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                OFFICE_QUERY,
              )}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
