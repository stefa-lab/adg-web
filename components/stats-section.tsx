"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

type Stat = { value: string; lines: string[] };

function CountUp({ target, start }: { target: number; start: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    // Respect the OS "reduce motion" setting: show the final number outright.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    const duration = 1400;
    const startedAt = performance.now();
    let frame = 0;

    function tick(now: number) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return <>{value}</>;
}

export function StatsSection() {
  const t = useTranslations("stats");
  const items = t.raw("items") as Stat[];
  const { ref, inView } = useInView<HTMLElement>();

  // En celular cada columna reserva solo el ancho que pide su número más largo.
  // Si todas midieran igual, la columna de la derecha ("5" y "3") arrastraría
  // el ancho del "4000" y dejaría un hueco delante de su rótulo.
  const anchoNumero = items.map((_, i) => {
    const digitos = Math.max(
      ...items.filter((_, j) => j % 2 === i % 2).map((s) => s.value.length),
    );
    // A 30px, cada cifra de Calibri Light ocupa 15px; +5 de respiro.
    return `${15 * digitos + 5}px`;
  });

  return (
    <section ref={ref} className="bg-[#F2F4FA] px-6 py-10 sm:py-8">
      <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-[1.55fr_1fr]">
        {/* Left: stats grid */}
        {/* En celular las columnas miden lo que pide su contenido y el bloque va
            centrado, para que el aire sobrante se reparta a los dos lados en vez
            de acumularse a la derecha. La separación crece con el ancho: apretada
            en un teléfono chico, holgada cerca de la tablet.

            De sm en adelante los tamaños ya no saltan en el breakpoint: número,
            rótulo, caja y separaciones bajan juntos a medida que se angosta la
            pantalla. Todos los clamp llegan a su máximo a 1072px de ventana, que
            es donde el contenedor toca su tope de 1024px: de ahí en adelante el
            escritorio queda exactamente como está aprobado. */}
        <div className="grid grid-cols-[auto_auto] justify-center gap-x-[clamp(1rem,6.5vw,3rem)] gap-y-5 sm:grid-cols-2 sm:justify-start sm:gap-x-[clamp(20px,4.63vw_-_9.63px,40px)] sm:gap-y-10">
          {items.map((item, i) => (
            <div
              key={item.value}
              className={`flex items-center gap-1.5 sm:gap-[clamp(8px,2.07px_+_0.926vw,12px)] ${
                inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {/* Ancho por columna en celular; en escritorio vuelven a medir
                  todas igual, que es como está aprobado. */}
              <span
                style={{ "--ancho-numero": anchoNumero[i] } as React.CSSProperties}
                className="font-calibri-light w-[var(--ancho-numero)] shrink-0 text-right text-3xl font-light leading-none text-[#2F6FB8] sm:w-[clamp(59px,5.667px_+_8.333vw,95px)] sm:text-[clamp(30px,3.333px_+_4.1667vw,48px)]"
              >
                <CountUp target={Number(item.value)} start={inView} />
              </span>
              <span className="font-calibri text-left text-[12px] font-bold uppercase leading-tight tracking-normal text-brand-navy sm:text-[clamp(12px,4.593px_+_1.1574vw,17px)] sm:leading-none sm:tracking-[0.06em]">
                {/* Las líneas pueden partirse solas mientras haya poco ancho:
                    en celular por las dos columnas, y entre tablet y escritorio
                    porque si no "COMPAÑÍAS MINERAS" se metía debajo del mapa.
                    Recién en xl hay sitio de sobra y se fuerza una sola línea. */}
                {item.lines.map((line) => (
                  <span key={line} className="block xl:whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        {/* Right: Peru map */}
        <div
          className={`flex justify-center sm:justify-end ${
            inView ? "animate-panel-in" : "opacity-0"
          }`}
          style={{ animationDelay: "0.5s" }}
        >
          <Image
            src="/images/home/mapa-peru.png"
            alt={t("mapAlt")}
            width={2247}
            height={2537}
            sizes="340px"
            quality={90}
            className="h-auto w-full max-w-[340px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
