"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LegalPanel } from "@/components/legal-panel";

const footerNav = [
  { href: "/adgeminco", key: "about" },
  { href: "/soluciones", key: "services" },
  { href: "/proveedores", key: "suppliers" },
  { href: "/talento", key: "talent" },
  { href: "/canal-etico", key: "ethics" },
  { href: "/contacto", key: "contact" },
] as const;

export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  // Same address shown on the contact page, so it only lives in one place.
  const tContact = useTranslations("pages.contact");
  const [comment, setComment] = useState("");
  // Qué documento legal está abierto, o null si no hay ninguno.
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);

  // No mail server yet: hand the comment to the visitor's own email app,
  // already addressed. Same approach as the contact form.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;
    window.location.href = `mailto:${tContact("mailValue")}?subject=${encodeURIComponent(
      t("writeTitle"),
    )}&body=${encodeURIComponent(comment)}`;
  }

  return (
    <footer>
      {/* Main dark area with background photo */}
      <div className="relative overflow-hidden bg-brand-navy">
        <Image
          src="/images/footer/footer-bg.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          quality={70}
          className="object-cover"
        />
        {/* Apilado en teléfonos, dos columnas en tablets y una sola fila desde
            xl. A 1024px las cuatro columnas no entran y se desbordaban. */}
        <div className="relative mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 sm:py-20 xl:flex xl:justify-between xl:py-28">
          {/* Brand + description + social */}
          <div className="xl:w-[250px] xl:shrink-0">
            <Image
              src="/images/logo/adgeminco-logo.png"
              alt="ADGEMINCO"
              width={3757}
              height={436}
              sizes="180px"
              quality={90}
              className="h-5 w-auto object-contain"
            />
            <p className="font-calibri mt-5 text-[14px] font-light leading-tight text-white">
              {t("description")}
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href="https://www.linkedin.com/company/adgeminco-sac/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center bg-[#2F6FB8] text-white transition-colors hover:bg-white hover:text-[#2F6FB8] lg:h-8 lg:w-8"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M6.9 21H3.4V9h3.5v12zM5.1 7.4A2.1 2.1 0 1 1 5.1 3a2.1 2.1 0 0 1 0 4.4zM21 21h-3.5v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.7V9H13v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61580952953344"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center bg-[#2F6FB8] text-white transition-colors hover:bg-white hover:text-[#2F6FB8] lg:h-8 lg:w-8"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.42 0-4.08 1.48-4.08 4.2v2.34H7.5V13h2.67v8h3.33z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("menuTitle")}
            </h3>
            <ul className="mt-4">
              {footerNav.map((item) => (
                <li key={item.key}>
                  {/* Extra vertical padding on touch screens so each row is a
                      comfortable finger target; desktop keeps the tight rhythm. */}
                  <Link
                    href={item.href}
                    className="font-calibri flex items-center gap-2 py-1.5 text-[14px] font-light uppercase text-white transition-all hover:font-bold hover:text-[#2F6FB8] lg:py-0"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-2.5 w-2.5 shrink-0 text-[#2F6FB8]"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                    {tNav(`${item.key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Oficinas. Es una lista para poder sumar otra (la de depósito, por
              ejemplo) añadiéndola en messages, sin tocar este archivo. */}
          <div className="xl:shrink-0">
            {(t.raw("offices") as { title: string; lines: string[] }[]).map(
              (oficina, i) => (
                <div key={oficina.title} className={i > 0 ? "mt-8" : undefined}>
                  <h3
                    className="font-medium uppercase tracking-wide text-white"
                    style={{ fontSize: "17px" }}
                  >
                    {oficina.title}
                  </h3>
                  <p className="font-calibri mt-3 text-[14px] font-light leading-snug text-white">
                    {oficina.lines.map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              ),
            )}

            {/* El bloque de teléfono queda fuera hasta que haya un número real.
                Los textos siguen en messages (phoneTitle, phoneLabel y
                phoneNumber): para devolverlo basta con recuperar este trozo. */}
          </div>

          {/* Write to us */}
          <div className="xl:w-[300px] xl:shrink-0">
            <h3 className="font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("writeTitle")}
            </h3>
            <p className="font-calibri mt-3 text-[14px] font-light leading-snug text-white">
              {t("writeText")}
            </p>
            <form
              className="mt-4 flex"
              onSubmit={handleSubmit}
              aria-label={t("writeTitle")}
            >
              <input
                type="text"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t("writePlaceholder")}
                aria-label={t("writePlaceholder")}
                // 16px on phones: below that iOS Safari zooms the whole page
                // in when the field gets focus.
                className="font-calibri min-w-0 flex-1 bg-white px-3 py-3 text-[16px] text-brand-navy outline-none placeholder:text-slate-400 lg:py-2 lg:text-[14px]"
              />
              <button
                type="submit"
                aria-label={t("writeTitle")}
                className="flex w-10 shrink-0 items-center justify-center bg-[#2F6FB8] text-white transition-colors hover:bg-white hover:text-[#2F6FB8]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div className="font-calibri flex gap-10 text-[14px] text-brand-navy">
            <button
              type="button"
              onClick={() => setLegal("terms")}
              className="cursor-pointer py-2.5 text-left transition-colors hover:text-[#2F6FB8] lg:py-0"
            >
              {t("terms")}
            </button>
            <button
              type="button"
              onClick={() => setLegal("privacy")}
              className="cursor-pointer py-2.5 text-left transition-colors hover:text-[#2F6FB8] lg:py-0"
            >
              {t("privacy")}
            </button>
          </div>
          {/* Puerta a la herramienta interna de firmas. Sin rótulo: quien
              tiene que llegar ya sabe que está aquí. */}
          <Link
            href="/firmas"
            aria-label={t("signatures")}
            title={t("signatures")}
            className="shrink-0 opacity-100 transition-opacity hover:opacity-60"
          >
            <Image
              src="/images/logo/adgeminco-logo-navy.png"
              alt="ADGEMINCO"
              width={4224}
              height={656}
              // A 16px de alto y con esta proporción el logo mide 103px de ancho.
              sizes="105px"
              quality={90}
              className="h-4 w-auto object-contain"
            />
          </Link>
        </div>
      </div>
      <LegalPanel documento={legal} onClose={() => setLegal(null)} />

    </footer>
  );
}
