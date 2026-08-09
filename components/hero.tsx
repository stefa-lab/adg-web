"use client";

import { useState } from "react";
import Image, { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Project = { name: string; location: string; featured?: boolean };

// Dos versiones de la portada. width/height solo fijan la proporción con la
// que se generan los tamaños; la foto se recorta con object-cover.
//
// `sizes` va por encima de 100vw a propósito: al recortar, object-cover dibuja
// la foto más ancha que la pantalla y solo se ve la parte central. Con 100vw el
// navegador bajaba una versión corta para ese ancho y luego la ampliaba, que es
// lo que la veía pixelada.
const { props: { srcSet: portadaEscritorio, sizes: sizesEscritorio } } =
  getImageProps({
    alt: "",
    quality: 80,
    sizes: "125vw",
    src: "/images/home/hero-cover.jpg",
    width: 2400,
    height: 1025,
  });

const { props: portadaMovil } = getImageProps({
  alt: "",
  quality: 80,
  // Por debajo de 640 la franja tiene alto fijo (506px) y `object-cover` dibuja
  // la foto desbordada por los lados para llenarlo, siempre con el mismo ancho:
  // 506 × (2539/2843) = 452px, sin importar la pantalla. Pedir ese número exacto
  // en vez de estimarlo con vw evita bajar un archivo del doble de lo necesario.
  sizes: "(min-width: 640px) 100vw, 460px",
  src: "/images/home/hero-cover-movil.jpg",
  // Medidas reales del archivo: fijan la proporción con la que se generan los
  // tamaños. Antes decían 1200x1024, que no era la del archivo.
  width: 2539,
  height: 2843,
});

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

  // En móvil la tira avanza sola, así que la lista va duplicada para que el
  // ciclo se cierre sin salto. La copia se oculta desde lg.
  const tarjetas = [...projects, ...projects];

  return (
    <section className="relative z-10">
      {/* La foto llega solo hasta donde empieza la tira de logos en celular
          (por eso el bottom); de sm en adelante cubre toda la sección y la
          tarjeta la monta por la mitad. Con <picture> el navegador descarga
          solo la versión que corresponde a su pantalla. */}
      {/* La portada es lo más grande de la pantalla y marca cuándo la página se
          ve cargada. Sin este aviso el navegador no la descubre hasta terminar
          de leer el HTML. Una etiqueta por tamaño de pantalla, para que cada
          dispositivo adelante solo su versión. */}
      <link
        rel="preload"
        as="image"
        media="(max-width: 639px)"
        imageSrcSet={portadaMovil.srcSet}
        imageSizes={portadaMovil.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(min-width: 640px)"
        imageSrcSet={portadaEscritorio}
        imageSizes={sizesEscritorio}
        fetchPriority="high"
      />
      <div className="absolute inset-x-0 bottom-[67px] top-0 bg-brand-navy sm:bottom-0">
        <picture>
            <source
            media="(min-width: 640px)"
            srcSet={portadaEscritorio}
            sizes={sizesEscritorio}
          />
          <img
            {...portadaMovil}
            alt=""
            aria-hidden
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
      </div>

      {/* En celular la portada es más baja y el texto más grande; de sm en
          adelante conserva las medidas de escritorio. */}
      <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center px-6 pt-20 text-center sm:min-h-[480px] sm:translate-y-14 sm:pt-24">
        <span className="mt-3 text-[20px] font-medium lowercase leading-tight text-white/70 sm:text-[18px] lg:text-[22px]">
          {t("overline")}
        </span>
        <h1 className="mt-1 max-w-3xl text-[34px] font-bold uppercase leading-tight text-white sm:text-[26px] lg:text-[34px]">
          {t("title")}
        </h1>
        <Link
          href="/adgeminco"
          className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy shadow-md transition-all duration-150 hover:bg-slate-100 active:scale-95"
        >
          {t("cta")}
        </Link>
      </div>

      {/* En celular la tarjeta va justo debajo de la foto; de sm en adelante
          monta a media altura sobre ella. */}
      <div className="relative px-6">
        <div
          className="mx-auto max-w-6xl rounded-2xl bg-white p-4 sm:translate-y-1/2 sm:p-6"
          style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
        >
          <div className="overflow-hidden lg:overflow-visible">
            <div className="logos-marquee flex lg:w-auto">
              {tarjetas.map((project, i) => {
                // La segunda mitad es la copia que cierra el ciclo: se oculta
                // en escritorio y no se anuncia a los lectores de pantalla.
                const index = i % projects.length;
                const esCopia = i >= projects.length;
                return (
              <div
                key={`${project.name}-${i}`}
                aria-hidden={esCopia}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative flex w-[170px] shrink-0 flex-col items-center gap-0.5 px-3 py-2 text-center leading-none transition-all duration-300 lg:w-auto lg:min-w-[170px] lg:flex-1 lg:shrink lg:py-4 lg:hover:z-10 lg:hover:-mb-12 lg:hover:-mt-11 lg:hover:rounded-2xl lg:hover:bg-white lg:hover:pb-16 lg:hover:pt-10 lg:hover:shadow-2xl lg:hover:ring-1 lg:hover:ring-black/5 ${
                  esCopia ? "lg:hidden" : ""
                } ${
                  index === 0 || index === projects.length - 1
                    ? "lg:hover:-mx-6 lg:hover:px-9"
                    : ""
                }`}
              >
                {index > 0 && (
                  <div
                    className={`absolute left-0 top-1/2 hidden h-[52%] w-[3px] -translate-y-1/2 bg-brand-gray-border transition-opacity duration-300 lg:block ${
                      hovered === index || hovered === index - 1
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  />
                )}
                {/* Caja de tamaño fijo: cada logo se centra dentro y todos
                    ocupan lo mismo, aunque unos sean anchos y otros altos. */}
                <div className="flex h-[74px] w-[140px] items-center justify-center lg:h-[100px] lg:w-[200px]">
                  {/* Gris por defecto en escritorio; en táctil no hay hover, así
                      que teléfonos y tablets muestran el de color directamente. */}
                  {/* El logo nunca se dibuja más ancho que su caja: 140px en
                      celular, 200px en escritorio. Sin `sizes` Next generaba el
                      srcset a partir de width={1334} y el teléfono se bajaba la
                      versión de 3840px para pintarla a 140. */}
                  <Image
                    src={projectLogos[index].gray}
                    alt={project.name}
                    width={1334}
                    height={461}
                    quality={90}
                    sizes="(min-width: 1024px) 200px, 140px"
                    className="hidden h-full w-full object-contain lg:block lg:group-hover:hidden"
                  />
                  <Image
                    src={projectLogos[index].color}
                    alt={project.name}
                    width={1334}
                    height={461}
                    quality={90}
                    sizes="(min-width: 1024px) 200px, 140px"
                    className="h-full w-full object-contain lg:hidden lg:group-hover:block"
                  />
                </div>
                <span className="text-[13px] font-bold uppercase leading-none text-brand-navy lg:text-[15px]">
                  {project.name}
                </span>
                <span className="font-calibri text-[14px] font-bold leading-none text-brand-navy/70 lg:text-[16px]">
                  {project.location}
                </span>
                {/* En móvil toda la tarjeta es tocable: la flecha va oculta y
                    esta capa cubre el logo y el texto. Son dos enlaces
                    distintos, nunca visibles a la vez, para no anidarlos. */}
                <Link
                  href={`/soluciones/operaciones-y-proyectos#${projectLogos[index].slug}`}
                  aria-label={project.name}
                  tabIndex={esCopia ? -1 : 0}
                  className="absolute inset-0 z-10 lg:hidden"
                />
                {/* Flecha: solo escritorio, aparece al pasar el cursor. */}
                <Link
                  href={`/soluciones/operaciones-y-proyectos#${projectLogos[index].slug}`}
                  aria-label={project.name}
                  className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#2F6FB8] text-white shadow-lg transition-all duration-300 hover:bg-brand-navy lg:absolute lg:bottom-5 lg:left-1/2 lg:flex lg:-translate-x-1/2 lg:opacity-0 lg:group-hover:opacity-100"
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
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
