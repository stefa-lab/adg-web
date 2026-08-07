"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useInView } from "@/hooks/use-in-view";

const CARD_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

type Card = { key: string; title: string; body: string };

export function SolutionsHub() {
  const t = useTranslations("pages.solutions");
  const cards = t.raw("cards") as Card[];
  const intro = useInView<HTMLDivElement>(0.3);
  const grid = useInView<HTMLDivElement>(0.2);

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
            className={`font-calibri text-[18px] leading-snug text-brand-navy ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t("intro.body")}
          </p>
        </div>
      </section>

      {/* The two sections live behind these cards */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div ref={grid.ref} className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          {cards.map((card, i) => (
            <article
              key={card.key}
              // Mismo hover que las cards de Proveedores/Clientes del home:
              // el fondo pasa a celeste, el texto a blanco y el botón se invierte.
              className={`group flex flex-col bg-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2F6FB8] ${
                grid.inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{
                boxShadow: CARD_SHADOW,
                animationDelay: `${0.1 + i * 0.12}s`,
              }}
            >
              <div className="relative h-[220px] w-full bg-brand-navy sm:h-[260px]">
                <Image
                  src={`/images/soluciones/${card.key}.jpg`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={80}
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col px-7 pb-7 pt-6">
                <h3 className="text-[22px] font-bold uppercase leading-tight text-brand-navy transition-colors duration-300 group-hover:text-white">
                  {card.title}
                </h3>
                <p className="font-calibri mt-3 text-[18px] leading-snug text-brand-navy transition-colors duration-300 group-hover:text-white/90">
                  {card.body}
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/soluciones/${card.key}`}
                    className="inline-flex items-center gap-2 bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 active:scale-[0.98] group-hover:bg-white group-hover:text-[#2F6FB8]"
                  >
                    {t("cta")}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="h-4 w-4"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
