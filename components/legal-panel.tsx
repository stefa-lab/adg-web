"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

type Apartado = { heading: string; paragraphs: string[] };

/**
 * Panel de textos legales. Sube desde abajo al pulsar los enlaces del pie, en
 * vez de llevarse al visitante a otra página: son textos cortos que se leen de
 * una vez y así no se pierde el sitio donde estaba.
 *
 * Ocupa todo el ancho de la pantalla, con el texto centrado en una columna
 * legible: a línea completa en un monitor grande cansaría de leer.
 */
export function LegalPanel({
  documento,
  onClose,
}: {
  documento: "privacy" | "terms" | null;
  onClose: () => void;
}) {
  const t = useTranslations("legal");
  const abierto = documento !== null;
  const botonCerrar = useRef<HTMLButtonElement>(null);

  // Escape cierra, y mientras está abierto la página de detrás no se desplaza.
  useEffect(() => {
    if (!abierto) return;

    const alPulsarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", alPulsarTecla);

    const desbordeAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // El foco entra al panel para que el teclado no siga en el pie de página.
    botonCerrar.current?.focus();

    return () => {
      document.removeEventListener("keydown", alPulsarTecla);
      document.body.style.overflow = desbordeAnterior;
    };
  }, [abierto, onClose]);

  // Se mantiene montado aunque esté cerrado: así la subida y la bajada se
  // pueden animar. Cuando está cerrado no recibe ni ratón ni teclado.
  const apartados = abierto ? (t.raw(`${documento}.sections`) as Apartado[]) : [];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end ${
        abierto ? "" : "pointer-events-none"
      }`}
      aria-hidden={!abierto}
    >
      {/* Velo. Al pulsarlo se cierra. */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-brand-navy/50 transition-opacity duration-300 motion-reduce:transition-none ${
          abierto ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        role="dialog"
        aria-modal={abierto}
        aria-labelledby="titulo-legal"
        className={`relative flex max-h-[88vh] w-full flex-col border-t-[3px] border-[#2F6FB8] bg-white transition-transform duration-300 ease-out motion-reduce:transition-none ${
          abierto ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ boxShadow: "0 -10px 30px rgba(55, 108, 180, 0.25)" }}
      >
        <div className="mx-auto flex w-full max-w-5xl items-start justify-between gap-6 px-6 pb-3 pt-8 sm:px-10">
          <div>
            <h2
              id="titulo-legal"
              className="text-[28px] leading-none text-brand-navy sm:text-[32px]"
            >
              {abierto ? t(`${documento}.title`) : ""}
            </h2>
          </div>

          <button
            ref={botonCerrar}
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="-mr-2 shrink-0 cursor-pointer p-2 text-brand-navy transition-colors hover:text-[#2F6FB8]"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="mx-auto w-full max-w-5xl px-6 pb-12 sm:px-10">
            {apartados.map((apartado) => (
              <section key={apartado.heading} className="mt-7 first:mt-3">
                <h3 className="text-[19px] leading-none text-brand-navy">
                  {apartado.heading}
                </h3>
                {/* El título va pegado a su párrafo y el aire se reserva para
                    separar apartados; así se distingue de un vistazo dónde
                    empieza cada uno. */}
                <div className="mt-2 space-y-3">
                  {apartado.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="font-calibri text-[16px] leading-snug text-brand-navy"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
