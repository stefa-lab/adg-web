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

  return (
    <section ref={ref} className="bg-[#F2F4FA] px-6 py-10 sm:py-8">
      <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-[1.55fr_1fr]">
        {/* Left: stats grid */}
        <div className="grid grid-cols-1 justify-start gap-x-10 gap-y-6 min-[560px]:grid-cols-[auto_auto] sm:gap-y-10">
          {items.map((item, i) => (
            <div
              key={item.value}
              className={`flex items-center gap-3 ${
                inView ? "animate-panel-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <span className="font-calibri-light w-[70px] shrink-0 text-right text-4xl font-light leading-none text-[#2F6FB8] sm:w-[95px] sm:text-5xl">
                <CountUp target={Number(item.value)} start={inView} />
              </span>
              <span className="font-calibri text-left text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-brand-navy sm:text-[17px]">
                {item.lines.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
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
