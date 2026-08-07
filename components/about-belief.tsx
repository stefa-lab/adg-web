"use client";

import { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

/**
 * La franja cambia de forma según la pantalla: en escritorio es muy panorámica
 * (relación 4.5) y en el celular casi el triple de compacta (1.4 a 1.65). La
 * versión móvil trae el panel azul dibujado en la propia foto, igual que la del
 * Home, y sobre ese panel cae el texto.
 *
 * El `<picture>` con los srcSet de `getImageProps` hace que cada dispositivo
 * descargue solo su versión. Con dos `<Image>` y clases de mostrar/ocultar el
 * navegador se baja las dos, y la de escritorio pesa 8.8 MB.
 */
const comun = {
  alt: "",
  loading: "eager" as const,
} satisfies Record<string, unknown>;

const {
  props: { srcSet: fotoEscritorio },
} = getImageProps({
  ...comun,
  src: "/images/about/creemos-que.jpg",
  width: 10639,
  height: 2621,
  quality: 80,
  sizes: "100vw",
});

const { props: fotoMovil } = getImageProps({
  ...comun,
  src: "/images/about/creemos-que-movil.jpg",
  width: 3080,
  height: 1667,
  quality: 90,
  // Por debajo de 640 la franja tiene alto fijo (260px) y `object-cover` la
  // dibuja desbordada por los lados para llenarlo, siempre con el mismo ancho:
  // 260 × 1.848 = 481px, sin importar la pantalla. Pedir ese número exacto es
  // más preciso que estimarlo con vw: ni se amplía ni se descarga de más.
  sizes: "(min-width: 640px) 100vw, 485px",
});

export function AboutBelief() {
  const t = useTranslations("pages.about.belief");
  const { ref, inView } = useInView<HTMLElement>(0.35);

  return (
    <section
      ref={ref}
      className="relative min-h-[260px] overflow-hidden sm:min-h-[300px]"
    >
      <picture>
        <source media="(min-width: 640px)" srcSet={fotoEscritorio} sizes="100vw" />
        <img
          {...fotoMovil}
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* En celular el texto va sobre el panel azul de la foto, como en el
          Home; desde sm vuelve a su sitio de siempre. */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center pl-[56%] pr-4 sm:ml-[57%] sm:pl-0 sm:pr-6">
        <span
          className={`font-calibri text-base font-bold uppercase leading-none tracking-wide text-white/80 sm:text-lg ${
            inView ? "animate-purpose-in" : "opacity-0"
          }`}
        >
          {t("overline")}
        </span>

        {/* La columna sobre el panel azul deja 142px en un teléfono de 360 y
            173px en uno de 430. La línea más larga ("FORMA DE CUIDAR") mide 134
            a 17px y 160 a 20px, así que el tamaño acompaña al ancho: 17px en el
            más chico, 20px de 430 en adelante. Con 18px fijos se pasaba por 1px
            y las líneas se volvían a partir solas. */}
        <h2 className="mt-1 max-w-lg text-[clamp(17px,1.57px_+_4.286vw,20px)] font-bold uppercase leading-none text-white sm:hidden">
          {t.raw("titleLinesMobile").map((line: string, i: number) => (
            <span
              key={line}
              className={`block ${inView ? "animate-purpose-in" : "opacity-0"}`}
              style={{ animationDelay: `${0.07 + i * 0.07}s` }}
            >
              {line}
            </span>
          ))}
        </h2>

        <h2 className="mt-1 hidden max-w-lg text-2xl font-bold uppercase leading-none text-white sm:block sm:text-3xl">
          {t.raw("titleLines").map((line: string, i: number) => (
            <span
              key={line}
              className={`block ${inView ? "animate-purpose-in" : "opacity-0"}`}
              style={{ animationDelay: `${0.07 + i * 0.07}s` }}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
