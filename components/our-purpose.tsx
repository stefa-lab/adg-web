"use client";

import { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

/**
 * Antes había dos `<Image>` con clases de mostrar y ocultar, y el navegador se
 * descargaba las dos versiones aunque solo se viera una. Con `<picture>` y los
 * srcSet de `getImageProps`, cada pantalla se baja únicamente la suya.
 */
const {
  props: { srcSet: propositoEscritorio },
} = getImageProps({
  alt: "",
  src: "/images/home/purpose-cover.jpg",
  width: 10638,
  height: 2620,
  quality: 80,
  sizes: "100vw",
});

const { props: propositoMovil } = getImageProps({
  alt: "",
  src: "/images/home/purpose-cover-movil.jpg",
  width: 3079,
  height: 1666,
  quality: 80,
  // Por debajo de 640 la franja tiene alto fijo (320px) y `object-cover` la
  // dibuja desbordada por los lados para llenarlo, siempre con el mismo ancho:
  // 320 × 1.848 = 592px, sin importar la pantalla. Pedir ese número exacto es
  // más preciso que estimarlo con vw: ni se amplía ni se descarga de más.
  sizes: "(min-width: 640px) 100vw, 600px",
});

export function OurPurpose() {
  const t = useTranslations("ourPurpose");
  const { ref, inView } = useInView<HTMLElement>(0.35);

  return (
    <section
      ref={ref}
      className="relative min-h-[320px] overflow-hidden sm:min-h-[380px]"
    >
      <picture>
        <source
          media="(min-width: 640px)"
          srcSet={propositoEscritorio}
          sizes="100vw"
        />
        <img
          {...propositoMovil}
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 z-10 flex flex-col justify-center pl-[56%] pr-4 sm:pl-[57%] sm:pr-6">
        <span
          className={`font-calibri text-base font-bold uppercase leading-none tracking-wide text-white/80 sm:text-lg ${
            inView ? "animate-purpose-in" : "opacity-0"
          }`}
        >
          {t("overline")}
        </span>
        {/* Mobile title lines */}
        <h2 className="mt-1 max-w-lg text-xl font-bold uppercase leading-none text-white sm:hidden">
          {t.raw("titleLinesMobile").map((line: string, i: number) => (
            <span
              key={line}
              className={`block ${
                inView ? "animate-purpose-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.07 + i * 0.07}s` }}
            >
              {line}
            </span>
          ))}
        </h2>
        {/* Desktop title lines */}
        <h2 className="mt-1 hidden max-w-lg text-3xl font-bold uppercase leading-none text-white sm:block">
          {t.raw("titleLines").map((line: string, i: number) => (
            <span
              key={line}
              className={`block ${
                inView ? "animate-purpose-in" : "opacity-0"
              }`}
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
