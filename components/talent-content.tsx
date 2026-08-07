"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const PHOTO_SHADOW = "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)";

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/adgeminco-sac/",
    path: "M6.9 21H3.4V9h3.5v12zM5.1 7.4A2.1 2.1 0 1 1 5.1 3a2.1 2.1 0 0 1 0 4.4zM21 21h-3.5v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.7V9H13v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61580952953344",
    path: "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.42 0-4.08 1.48-4.08 4.2v2.34H7.5V13h2.67v8h3.33z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@seleccionadg",
    path: "M16.6 3h-3v12.1a2.2 2.2 0 1 1-1.8-2.2v-3a5.2 5.2 0 1 0 4.8 5.2V9.3a6.4 6.4 0 0 0 3.7 1.2V7.6a3.6 3.6 0 0 1-3.7-3.6V3z",
  },
];

export function TalentContent() {
  const t = useTranslations("pages.talent");
  const intro = useInView<HTMLDivElement>(0.3);
  const community = useInView<HTMLDivElement>(0.2);
  const titleLines = t.raw("community.titleLines") as string[];
  const paragraphs = t.raw("community.paragraphs") as string[];

  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        {/* Intro: title on the left, lead paragraph on the right */}
        <div
          ref={intro.ref}
          className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16"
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

        {/* Talent community banner. The navy card overlays the photo on desktop
            and stacks underneath it on phones, where there is no room. */}
        <div
          ref={community.ref}
          className={`relative mt-14 ${
            community.inView ? "animate-panel-in" : "opacity-0"
          }`}
          style={{ boxShadow: PHOTO_SHADOW }}
        >
          {/* On md+ the photo fills the box and the card sits inside it in
              normal flow, so the box grows with the card and the card can
              never spill past the photo. */}
          {/* Fixed height on phones, fills the box from md up. `fill` needs an
              explicit height, hence the wrapper class swap at the breakpoint. */}
          <div className="relative h-[220px] w-full bg-brand-navy md:absolute md:inset-0 md:h-full">
            <Image
              src="/images/talento/comunidad-talentos.jpg"
              alt={t("community.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              quality={80}
              className="object-cover"
            />
          </div>

          <div className="relative md:min-h-[380px] md:p-10">
            <div className="bg-brand-navy px-7 py-7 md:max-w-[320px]">
              <h3 className="font-calibri text-[28px] font-bold leading-[1.05] text-white">
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h3>
              <div className="mt-4 space-y-3">
                {paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-calibri-light text-[15px] font-light leading-snug text-white"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center bg-[#2F6FB8] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#2F6FB8] hover:shadow-lg active:scale-95 lg:h-8 lg:w-8"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
