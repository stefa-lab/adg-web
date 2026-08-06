"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

export function OurPurpose() {
  const t = useTranslations("ourPurpose");
  const { ref, inView } = useInView<HTMLElement>(0.35);

  return (
    <section
      ref={ref}
      className="relative min-h-[320px] overflow-hidden sm:min-h-[380px]"
    >
      {/* Desktop image */}
      <Image
        src="/images/home/purpose-cover.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={80}
        className="hidden object-cover sm:block"
      />
      {/* Mobile image */}
      <Image
        src="/images/home/purpose-cover-movil.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={80}
        className="object-cover sm:hidden"
      />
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
