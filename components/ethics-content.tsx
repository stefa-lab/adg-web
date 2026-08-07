"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const FIELD_CLASS =
  "font-calibri mt-1 w-full bg-[#F2F4FA] px-3 py-2 text-[18px] text-brand-navy outline-none focus:ring-2 focus:ring-[#2F6FB8]";
const LABEL_CLASS = "font-calibri text-[18px] leading-snug text-brand-navy";

export function EthicsContent() {
  const t = useTranslations("pages.ethics");
  const options = t.raw("selectOptions") as string[];
  const intro = useInView<HTMLElement>(0.3);
  const form = useInView<HTMLElement>(0.15);

  return (
    <>
      {/* Intro */}
      <section ref={intro.ref} className="bg-[#F2F4FA] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center md:gap-16">
          <h2
            className={`font-calibri text-3xl leading-none text-brand-navy sm:text-4xl ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("introTitleTop")}{" "}
            {/* En celular va todo en un renglón; desde sm vuelve a partirse en
                dos como está aprobado. El {" "} es necesario porque JSX se come
                el espacio entre un texto y el elemento de la línea siguiente. */}
            <span className="font-bold sm:block">{t("introTitleBottom")}</span>
          </h2>
          <p
            className={`font-calibri text-[18px] leading-snug text-brand-navy ${
              intro.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t("introText")}
          </p>
        </div>
      </section>

      {/* Form */}
      <section ref={form.ref} className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-start md:gap-16">
          <div className={form.inView ? "animate-panel-in" : "opacity-0"}>
            <h2 className="font-calibri text-[25px] font-bold text-brand-navy">
              {t("formTitle")}
            </h2>

            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => e.preventDefault()}
              aria-label={t("formTitle")}
            >
              {/* Custom chevron: the native one hugs the right edge and
                  can't be nudged with padding. */}
              <label className="relative block">
                <span className="sr-only">{t("selectPlaceholder")}</span>
                <select
                  defaultValue=""
                  aria-label={t("selectPlaceholder")}
                  className={`${FIELD_CLASS} mt-0 appearance-none pr-12`}
                >
                  <option value="" disabled>
                    {t("selectPlaceholder")}
                  </option>
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2F6FB8]"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{t("fieldName")}</span>
                <input
                  type="text"
                  aria-label={t("fieldName")}
                  className={FIELD_CLASS}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{t("fieldPhone")}</span>
                <input
                  type="tel"
                  aria-label={t("fieldPhone")}
                  className={FIELD_CLASS}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{t("fieldEmail")}</span>
                <input
                  type="email"
                  aria-label={t("fieldEmail")}
                  className={FIELD_CLASS}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{t("fieldOrganization")}</span>
                <input
                  type="text"
                  aria-label={t("fieldOrganization")}
                  className={FIELD_CLASS}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{t("fieldReason")}</span>
                <textarea
                  rows={4}
                  aria-label={t("fieldReason")}
                  className={`${FIELD_CLASS} resize-none`}
                />
              </label>

              <button
                type="submit"
                className="w-full bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98]"
              >
                {t("submit")}
              </button>
            </form>
          </div>

          {/* Side note */}
          <p
            className={`font-calibri text-[18px] leading-snug text-brand-navy ${
              form.inView ? "animate-panel-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.14s" }}
          >
            {t("formNote")}
          </p>
        </div>
      </section>
    </>
  );
}
