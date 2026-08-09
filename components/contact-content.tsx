"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/use-in-view";

const OFFICE_QUERY = "C. Fermin Tanguis 145, La Victoria 15034, Lima, Peru";

function Field({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-calibri text-[18px] text-brand-navy">{label}</span>
      <input
        type={type}
        aria-label={label}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-calibri mt-1 w-full bg-[#F2F4FA] px-3 py-2 text-[18px] text-brand-navy outline-none focus:ring-2 focus:ring-[#2F6FB8]"
      />
    </label>
  );
}

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactContent() {
  const t = useTranslations("pages.contact");
  const card = useInView<HTMLDivElement>(0.15);
  const map = useInView<HTMLElement>(0.2);
  const [form, setForm] = useState(EMPTY_FORM);

  const set = (field: keyof typeof EMPTY_FORM) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  // No mail server yet, so the button hands the message to the visitor's own
  // email app, already addressed and filled in. Swap this for a POST to an
  // API route once a sending service is set up.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = form.subject.trim() || t("formTitle");
    const body = [
      `${t("fieldName")}: ${form.name}`,
      `${t("fieldEmail")}: ${form.email}`,
      `${t("fieldPhone")}: ${form.phone}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${t("mailValue")}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      {/* Card overlapping the banner */}
      <div className="relative z-20 px-6">
        <div
          ref={card.ref}
          className={`mx-auto -mt-16 max-w-4xl rounded-2xl bg-white p-6 sm:-mt-20 sm:p-10 ${
            card.inView ? "animate-panel-in" : "opacity-0"
          }`}
          style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
        >
          <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-12">
            {/* Contact details */}
            <div>
              <h2 className="font-calibri text-[25px] font-bold text-brand-navy">
                {t("infoTitle")}
              </h2>
              <dl className="mt-5 space-y-4">
                {[
                  // Las tres oficinas van juntas y el correo cierra la lista.
                  [t("officeLabel"), t("officeValue")],
                  [t("depotLabel"), t("depotValue")],
                  [t("arequipaLabel"), t("arequipaValue")],
                  // El correo y el celular no se muestran aquí. Ojo: mailValue
                  // sigue haciendo falta, es la dirección a la que envía el
                  // formulario de más abajo; no la borres de messages.
                  // Para volver a mostrarlos, añade su línea a esta lista.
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
                onSubmit={handleSubmit}
                aria-label={t("formTitle")}
              >
                <div className="grid gap-4 min-[480px]:grid-cols-2">
                  <Field
                    label={t("fieldName")}
                    value={form.name}
                    onChange={set("name")}
                    required
                  />
                  <Field
                    label={t("fieldEmail")}
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    required
                  />
                  <Field
                    label={t("fieldPhone")}
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                  />
                  <Field
                    label={t("fieldSubject")}
                    value={form.subject}
                    onChange={set("subject")}
                  />
                </div>
                <label className="block">
                  <span className="font-calibri text-[18px] text-brand-navy">
                    {t("fieldMessage")}
                  </span>
                  <textarea
                    rows={3}
                    required
                    aria-label={t("fieldMessage")}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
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
