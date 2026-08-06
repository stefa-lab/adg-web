"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useInView } from "@/hooks/use-in-view";

export function BackOffice() {
  const t = useTranslations("backOffice");
  const { ref, inView } = useInView<HTMLElement>(0.25);

  return (
    <section ref={ref} className="bg-slate-50 px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 sm:items-center">
        <p
          className={`font-calibri max-w-sm text-[18px] leading-relaxed text-brand-navy ${
            inView ? "animate-panel-in" : "opacity-0"
          }`}
        >
          {t("description")}
        </p>

        <div className="grid grid-cols-1 gap-8 min-[520px]:grid-cols-2">
          <div
            className={`group relative flex flex-col overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2F6FB8] ${
              inView ? "animate-panel-in" : "opacity-0"
            }`}
            style={{
              boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
              animationDelay: "0.14s",
            }}
          >
            <div className="relative aspect-[5/2] w-full">
              <Image
                src="/images/home/proveedores-card.jpg"
                alt={t("suppliers.title")}
                fill
                sizes="(max-width: 520px) 100vw, 25vw"
                quality={80}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col px-4 pt-4 pb-4 sm:px-6">
              <h3 className="font-bold uppercase text-brand-navy transition-colors duration-300 group-hover:text-white" style={{ fontSize: '18px' }}>
                {t("suppliers.title")}
              </h3>
              <p className="font-calibri mt-1 leading-tight line-clamp-3 text-brand-navy transition-colors duration-300 group-hover:text-white/90" style={{ fontSize: '18px' }}>
                {t("suppliers.body")}
              </p>
              <Link
                href="/proveedores"
                aria-label={t("suppliers.title")}
                className="mt-3 flex h-10 w-10 items-center justify-center self-end rounded-full bg-[#2F6FB8] text-white shadow-md transition-colors duration-300 group-hover:bg-white group-hover:text-[#2F6FB8] lg:h-7 lg:w-7"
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
          </div>

          <div
            className={`group relative flex flex-col overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2F6FB8] ${
              inView ? "animate-panel-in" : "opacity-0"
            }`}
            style={{
              boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
              animationDelay: "0.28s",
            }}
          >
            <div className="relative aspect-[5/2] w-full">
              <Image
                src="/images/home/clientes-card.jpg"
                alt={t("clients.title")}
                fill
                sizes="(max-width: 520px) 100vw, 25vw"
                quality={80}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col px-4 pt-4 pb-4 sm:px-6">
              <h3 className="font-bold uppercase text-brand-navy transition-colors duration-300 group-hover:text-white" style={{ fontSize: '18px' }}>
                {t("clients.title")}
              </h3>
              <p className="font-calibri mt-1 leading-tight line-clamp-3 text-brand-navy transition-colors duration-300 group-hover:text-white/90" style={{ fontSize: '18px' }}>
                {t("clients.body")}
              </p>
              <Link
                href="/soluciones/operaciones-y-proyectos"
                aria-label={t("clients.title")}
                className="mt-3 flex h-10 w-10 items-center justify-center self-end rounded-full bg-[#2F6FB8] text-white shadow-md transition-colors duration-300 group-hover:bg-white group-hover:text-[#2F6FB8] lg:h-7 lg:w-7"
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
          </div>
        </div>
      </div>
    </section>
  );
}
