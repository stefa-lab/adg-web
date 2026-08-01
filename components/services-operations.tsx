"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

type Operation = { name: string; district: string; body: string };

// Logos here are trimmed copies (no transparent padding) so they sit flush
// against the left edge. The originals stay untouched for the home page.
const OPERATION_ASSETS = [
  { slug: "yanaquihua", logo: "/images/services/logos/yanaquihua.png", photo: "/images/services/yanaquihua.jpg" },
  { slug: "orex", logo: "/images/services/logos/orex.png", photo: "/images/services/orex.jpg" },
  { slug: "chalhuane", logo: "/images/services/logos/chalhuane.png", photo: "/images/services/chalhuane.jpg" },
  { slug: "soledad", logo: "/images/services/logos/soledad.png", photo: "/images/services/soledad.jpg" },
  { slug: "alicia", logo: "/images/services/logos/alicia.png", photo: "/images/services/alicia.jpg" },
];

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

function OperationRow({
  item,
  assets,
  reversed,
}: {
  item: Operation;
  assets: { slug: string; logo: string; photo: string };
  reversed: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div
      ref={ref}
      id={assets.slug}
      // Offsets the jump so the sticky header doesn't cover the block.
      className="grid scroll-mt-28 items-center gap-10 sm:grid-cols-2 sm:gap-16"
    >
      {/* Text block */}
      <div
        className={`${reversed ? "order-1 sm:order-2" : ""} ${
          inView ? "animate-panel-in" : "opacity-0"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.logo}
          alt={item.name}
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
        className={`overflow-hidden ${reversed ? "order-2 sm:order-1" : ""} ${
          inView ? "animate-panel-in" : "opacity-0"
        }`}
        style={{ boxShadow: PHOTO_SHADOW, animationDelay: "0.14s" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.photo}
          alt={item.name}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

export function ServicesOperations() {
  const t = useTranslations("pages.services.operations");
  const items = t.raw("items") as Operation[];
  const intro = useInView<HTMLElement>(0.3);

  return (
    <>
      {/* Intro */}
      <section ref={intro.ref} className="bg-[#F2F4FA] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 sm:items-center sm:gap-16">
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("titleTop")}
            <span className="block font-bold">{t("titleBottom")}</span>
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
