"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

type Operation = { name: string; district: string; body: string };

// Logos here are trimmed copies (no transparent padding) so they sit flush
// against the left edge. The originals stay untouched for the home page.
// logoW/logoH son las medidas reales del archivo: cada logo tiene una
// proporción distinta y sin ellas next/image los deformaría.
const OPERATION_ASSETS = [
  { slug: "yanaquihua", logo: "/images/services/logos/yanaquihua.png", logoW: 1213, logoH: 268, photo: "/images/services/yanaquihua.jpg" },
  { slug: "orex", logo: "/images/services/logos/orex.png", logoW: 810, logoH: 351, photo: "/images/services/orex.jpg" },
  { slug: "chalhuane", logo: "/images/services/logos/chalhuane.png", logoW: 938, logoH: 430, photo: "/images/services/chalhuane.jpg" },
  { slug: "soledad", logo: "/images/services/logos/soledad.png", logoW: 1021, logoH: 317, photo: "/images/services/soledad.jpg" },
  { slug: "alicia", logo: "/images/services/logos/alicia.png", logoW: 913, logoH: 320, photo: "/images/services/alicia.jpg" },
];

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

function OperationRow({
  item,
  assets,
  reversed,
}: {
  item: Operation;
  assets: (typeof OPERATION_ASSETS)[number];
  reversed: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div
      ref={ref}
      id={assets.slug}
      // Offsets the jump so the sticky header doesn't cover the block.
      className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      {/* Text block */}
      <div
        className={`${reversed ? "order-1 md:order-2" : ""} ${
          inView ? "animate-panel-in" : "opacity-0"
        }`}
      >
        {/* Cada logo se dibuja a 48px de alto, así que su ancho depende de su
            propia proporción: el de Yanaquihua sale a 217px y el de Chalhuane a
            105. Se calcula aquí en vez de poner un número fijo, porque con uno
            solo los estrechos se descargaban al doble de lo necesario. Sin
            `sizes` Next partía de logoW (unos 1000px) y el teléfono llegaba a
            bajarse versiones de 3840px para pintarlas a 105. */}
        <Image
          src={assets.logo}
          alt={item.name}
          width={assets.logoW}
          height={assets.logoH}
          quality={90}
          sizes={`${Math.min(230, Math.round((48 * assets.logoW) / assets.logoH))}px`}
          className="h-12 w-auto max-w-[230px] object-contain object-left"
        />
        <h3 className="mt-4 text-[22px] font-bold leading-tight text-brand-navy">
          {item.name}
        </h3>
        <p className="font-calibri text-[17px] font-bold leading-tight text-brand-navy">
          {item.district}
        </p>
        <div className="mt-3 max-w-sm space-y-3">
          {item.body.split("\n\n").map((paragraph) => (
            <p
              key={paragraph}
              className="font-calibri text-[15px] leading-snug text-brand-navy"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Photo */}
      <div
        className={`overflow-hidden ${reversed ? "order-2 md:order-1" : ""} ${
          inView ? "animate-panel-in" : "opacity-0"
        }`}
        style={{ boxShadow: PHOTO_SHADOW, animationDelay: "0.14s" }}
      >
        {/* Alto natural de la foto: por eso lleva width/height y no `fill`. */}
        <Image
          src={assets.photo}
          alt={item.name}
          width={2641}
          height={3231}
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={80}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

export function ServicesOperations() {
  const t = useTranslations("pages.operations.operations");
  const items = t.raw("items") as Operation[];
  const intro = useInView<HTMLElement>(0.3);

  return (
    <>
      {/* Intro */}
      <section ref={intro.ref} className="bg-[#F2F4FA] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center md:gap-16">
          <h2
            // Este título es el más largo de la web: en un renglón necesita
            // 308px y un teléfono de 360 solo deja 312. De 360 en adelante va a
            // sus 30px de siempre; por debajo baja lo justo para no partirse.
            className={`font-calibri text-[clamp(26px,10vw_-_6px,30px)] leading-none text-brand-navy sm:text-4xl ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("titleTop")}{" "}
            {/* En celular va todo en un renglón; desde sm vuelve a partirse en
                dos como está aprobado. El {" "} es necesario porque JSX se come
                el espacio entre un texto y el elemento de la línea siguiente. */}
            <span className="font-bold sm:block">{t("titleBottom")}</span>
          </h2>
          <p
            className={`font-calibri text-[18px] leading-snug text-brand-navy ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t("description")}
          </p>
        </div>
      </section>

      {/* Operations, alternating sides */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-16 sm:space-y-24">
          {items.map((item, i) => (
            <OperationRow
              key={item.name}
              item={item}
              assets={OPERATION_ASSETS[i]}
              reversed={i % 2 === 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}
