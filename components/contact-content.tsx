"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const OFFICE_QUERY = "C. Fermin Tanguis 145, La Victoria 15034, Lima, Peru";

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block">
      <span className="font-calibri text-[18px] text-brand-navy">{label}</span>
      <input
        type={type}
        aria-label={label}
        className="font-calibri mt-1 w-full bg-[#F2F4FA] px-3 py-2 text-[18px] text-brand-navy outline-none focus:ring-2 focus:ring-[#2F6FB8]"
      />
    </label>
  );
}

export function ContactContent() {
  const t = useTranslations("pages.contact");
  const card = useInView<HTMLDivElement>(0.15);
  const map = useInView<HTMLElement>(0.2);

  return (
    <>
      {/* Card overlapping the banner */}
      <div className="relative z-20 px-6">
        <div
          ref={card.ref}
          className={`mx-auto -mt-16 max-w-4xl rounded-2xl bg-white p-8 sm:-mt-20 sm:p-10 ${
            card.inView ? "animate-panel-in" : "opacity-0"
          }`}
          style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
        >
          <div className="grid gap-10 sm:grid-cols-[1fr_1.6fr] sm:gap-12">
            {/* Contact details */}
            <div>
              <h2 className="font-calibri text-[25px] font-bold text-brand-navy">
                {t("infoTitle")}
              </h2>
              <dl className="mt-5 space-y-4">
                {[
                  [t("officeLabel"), t("officeValue")],
                  [t("mailLabel"), t("mailValue")],
                  [t("phoneLabel"), t("phoneValue")],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-calibri text-[18px] font-bold text-brand-navy">
                      {label}
                    </dt>
                    <dd className="font-calibri text-[18px] leading-snug text-brand-navy">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Message form */}
            <div>
              <h2 className="font-calibri text-[25px] font-bold text-brand-navy">
                {t("formTitle")}
              </h2>
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => e.preventDefault()}
                aria-label={t("formTitle")}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t("fieldName")} />
                  <Field label={t("fieldEmail")} type="email" />
                  <Field label={t("fieldPhone")} type="tel" />
                  <Field label={t("fieldSubject")} />
                </div>
                <label className="block">
                  <span className="font-calibri text-[18px] text-brand-navy">
                    {t("fieldMessage")}
                  </span>
                  <textarea
                    rows={3}
                    aria-label={t("fieldMessage")}
                    className="font-calibri mt-1 w-full resize-none bg-[#F2F4FA] px-3 py-2 text-[18px] text-brand-navy outline-none focus:ring-2 focus:ring-[#2F6FB8]"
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
          </div>
        </div>
      </div>

      {/* Map */}
      <section ref={map.ref} className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            className={`font-calibri text-[25px] font-bold text-[#2F6FB8] ${
              map.inView ? "animate-purpose-in" : "opacity-0"
            }`}
          >
            {t("mapTitle")}
          </h2>
          <p
            className={`font-calibri mx-auto mt-2 max-w-lg text-[18px] leading-snug text-brand-navy ${
              map.inView ? "animate-purpose-in" : "opacity-0"
            }`}
            style={{ animationDelay: "0.08s" }}
          >
            {t("mapDescription")}
          </p>
          <div
            className={`mt-8 overflow-hidden rounded-2xl ${
              map.inView ? "animate-panel-in" : "opacity-0"
            }`}
            style={{
              boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)",
              animationDelay: "0.16s",
            }}
          >
            <iframe
              title={t("mapTitle")}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                OFFICE_QUERY,
              )}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
