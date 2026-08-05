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
      <Image
        src="/images/home/purpose-cover.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={80}
        className="object-cover"
      />
      {/* On mobile the text sits on top of the photo instead of beside it,
          so it needs a scrim to stay legible. */}
      <div
        className="absolute inset-0 bg-brand-navy/45 sm:hidden"
        aria-hidden
      />
      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:ml-[57%] sm:px-6">
        <span
          className={`font-calibri text-base font-bold uppercase leading-none tracking-wide text-white/80 sm:text-lg ${
            inView ? "animate-purpose-in" : "opacity-0"
          }`}
        >
          {t("overline")}
        </span>
        <h2 className="mt-1 max-w-lg text-2xl font-bold uppercase leading-none text-white sm:text-3xl">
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
