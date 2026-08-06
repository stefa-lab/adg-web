"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

type Tab = {
  key: string;
  label: string;
  /** Frase que introduce la lista, en negrita. */
  lead?: string;
  paragraphs: string[];
  /** Muestra cada párrafo con la flecha celeste, como una lista. */
  bulleted?: boolean;
  /** Párrafos de cierre, después de la lista. */
  closing?: string[];
};

const CHEVRON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className="mt-[7px] h-2.5 w-2.5 shrink-0 text-[#2F6FB8]"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/**
 * Panel con pestañas: etiqueta azul, línea celeste y caja blanca. Solo se
 * dibuja la pestaña activa, así que el panel crece hacia abajo sin mover lo
 * que tiene encima (la fila va anclada arriba con md:items-start).
 */
function TabbedPanel({
  tabs,
  extras,
}: {
  tabs: Tab[];
  /** Contenido extra al pie de una pestaña concreta, por su `key`. */
  extras?: Record<string, React.ReactNode>;
}) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div>
      <div role="tablist" className="flex items-end">
        {tabs.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              // Las dos llevan borde inferior, transparente en la inactiva,
              // para que midan igual y nada salte al cambiar.
              // Más alto en táctil; en escritorio conserva el alto aprobado.
              className={`border-b-2 px-4 py-3.5 text-[13px] font-bold uppercase leading-none tracking-[0.08em] transition-colors duration-200 lg:py-2 ${
                isActive
                  ? "border-[#2F6FB8] bg-brand-navy text-white"
                  : "border-transparent bg-[#E8ECF7] text-[#2F6FB8] hover:bg-[#DCE3F2]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="h-px w-full bg-[#2F6FB8]" />

      <div
        key={tab.key}
        role="tabpanel"
        className="animate-panel-in bg-white px-6 py-6"
        style={{ boxShadow: PHOTO_SHADOW }}
      >
        {tab.lead ? (
          <h3 className="font-calibri mb-4 text-[17px] font-bold leading-snug text-brand-navy">
            {tab.lead}
          </h3>
        ) : null}

        <div className="space-y-4">
          {tab.paragraphs.map((paragraph) =>
            tab.bulleted ? (
              <div key={paragraph} className="flex gap-3">
                {CHEVRON}
                {/* Alineado a la izquierda: justificar una lista corta abre
                    huecos entre palabras. */}
                <p className="font-calibri text-[17px] leading-snug text-brand-navy">
                  {paragraph}
                </p>
              </div>
            ) : (
              <p
                key={paragraph}
                className="font-calibri hyphens-auto text-justify text-[17px] leading-snug text-brand-navy"
              >
                {paragraph}
              </p>
            ),
          )}
        </div>

        {tab.closing ? (
          <div className="mt-6 space-y-4">
            {tab.closing.map((paragraph) => (
              <p
                key={paragraph}
                className="font-calibri hyphens-auto text-justify text-[17px] leading-snug text-brand-navy"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        {extras?.[tab.key] ?? null}
      </div>
    </div>
  );
}

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

// El registro es un Excel que llena el proveedor y devuelve por correo.
const REGISTRY_DOC = "/documentos/Formulario_Registro_Proveedores_ADGEMINCO.xlsx";

function DownloadButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      download
      className="mt-3 flex w-full max-w-md items-center justify-center bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98]"
    >
      {label}
    </a>
  );
}

export function SuppliersContent() {
  const t = useTranslations("pages.suppliers");
  const intro = useInView<HTMLDivElement>(0.3);
  const policy = useInView<HTMLDivElement>(0.25);
  const commitment = useInView<HTMLElement>(0.35);
  const registry = useInView<HTMLDivElement>(0.25);
  const sourcing = useInView<HTMLDivElement>(0.2);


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
            {t("intro.titleTop")}
            <span className="block font-bold">{t("intro.titleBottom")}</span>
          </h2>
          <div className="space-y-4">
            {(t.raw("intro.paragraphs") as string[]).map((paragraph, i) => (
              <p
                key={paragraph}
                className={`font-calibri text-[18px] leading-snug text-brand-navy ${
                  intro.inView ? "animate-purpose-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.1 + i * 0.08}s` }}
              >
                {/* Los saltos escritos en el texto se respetan solo en
                    escritorio; en móvil la columna es angosta y el texto fluye
                    solo, que es como mejor se lee. */}
                {paragraph.split("\n").map((linea, j) => (
                  <span key={linea}>
                    {j > 0 && <br className="hidden lg:inline" />}
                    {linea}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Purchasing policy: título a la izquierda y panel de dos pestañas.
          Poco margen abajo porque la sección siguiente continúa el tema. */}
      <section className="bg-white px-6 pb-8 pt-16 sm:pb-10 sm:pt-20">
        <div
          ref={policy.ref}
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[2fr_3fr] md:items-start md:gap-12"
        >
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              policy.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("policy.titleTop")}{" "}
            <span className="font-bold">{t("policy.titleBottom")}</span>
          </h2>

          <div
            className={policy.inView ? "animate-panel-in" : "opacity-0"}
            style={{ animationDelay: "0.14s" }}
          >
            <TabbedPanel tabs={t.raw("policy.tabs") as Tab[]} />
          </div>
        </div>
      </section>

      {/* Responsible sourcing: mismo reparto y ancho que Política de compras */}
      <section className="bg-white px-6 pb-16 pt-8 sm:pb-20 sm:pt-10">
        <div
          ref={sourcing.ref}
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[2fr_3fr] md:items-start md:gap-12"
        >
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              sourcing.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("responsibleSourcing.titleTop")}
            <span className="block font-bold">
              {t("responsibleSourcing.titleBottom")}
            </span>
          </h2>

          <div
            className={sourcing.inView ? "animate-panel-in" : "opacity-0"}
            style={{ animationDelay: "0.12s" }}
          >
            <TabbedPanel tabs={t.raw("responsibleSourcing.tabs") as Tab[]} />
          </div>
        </div>
      </section>

      {/* Commitment banner: photo only, text sits over its right-hand side */}
      <section
        ref={commitment.ref}
        className="relative min-h-[280px] overflow-hidden sm:min-h-[340px]"
      >
        <Image
          src="/images/proveedores/compromiso.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          quality={80}
          className="bg-brand-navy object-cover"
        />

        {/* On phones the text lands on top of the photo, so it needs a scrim. */}
        <div className="absolute inset-0 bg-brand-navy/45 md:hidden" aria-hidden />

        <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:ml-[57%] md:pr-10">
          <span
            className={`font-calibri text-[14px] font-bold uppercase leading-none tracking-wide text-white/80 sm:text-[16px] ${
              commitment.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("commitment.overline")}
          </span>
          <h2 className="mt-2 text-[20px] font-bold uppercase leading-tight text-white sm:text-[24px]">
            {t.raw("commitment.titleLines").map((line: string, i: number) => (
              <span
                key={line}
                className={`block ${
                  commitment.inView ? "animate-purpose-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.07 + i * 0.07}s` }}
              >
                {line}
              </span>
            ))}
          </h2>
        </div>
      </section>

      {/* Become a supplier: mismo reparto y panel que las secciones de arriba,
          con el botón de descarga debajo del panel. */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div
          ref={registry.ref}
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[2fr_3fr] md:items-start md:gap-12"
        >
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              registry.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("registry.titleTop")}
            <span className="block font-bold">{t("registry.titleBottom")}</span>
          </h2>

          <div
            className={registry.inView ? "animate-panel-in" : "opacity-0"}
            style={{ animationDelay: "0.12s" }}
          >
            {/* La descarga, el correo y la nota viven dentro de la pestaña
                de Documentación, que es donde tienen sentido. */}
            <TabbedPanel
              tabs={t.raw("registry.tabs") as Tab[]}
              extras={{
                documentacion: (
                  <>
                    <p className="font-calibri mt-6 text-[13px] leading-tight text-brand-navy/70">
                      {t.raw("registry.noteLines").map((line: string) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>

                    <DownloadButton
                      href={REGISTRY_DOC}
                      label={t("registry.cta")}
                    />

                    <p className="font-calibri mt-5 text-[17px] leading-snug text-brand-navy">
                      {t("registry.emailLabel")}
                    </p>
                    <a
                      href={`mailto:${t("registry.email")}`}
                      className="font-calibri inline-block break-words py-1 text-[18px] font-bold text-brand-navy transition-colors hover:text-[#2F6FB8]"
                    >
                      {t("registry.email")}
                    </a>
                  </>
                ),
              }}
            />
          </div>
        </div>
      </section>

    </>
  );
}
