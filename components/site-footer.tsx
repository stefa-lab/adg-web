"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const footerNav = [
  { href: "/adgeminco", key: "about" },
  { href: "/servicios", key: "services" },
  { href: "/talento", key: "talent" },
  { href: "/proveedores", key: "suppliers" },
  { href: "/canal-etico", key: "ethics" },
  { href: "/contacto", key: "contact" },
] as const;

export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer>
      {/* Main dark area with background photo */}
      <div className="relative overflow-hidden bg-brand-navy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/footer/footer-bg.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-20 sm:flex-row sm:justify-between sm:py-28">
          {/* Brand + description + social */}
          <div className="sm:w-[250px] sm:shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/adgeminco-logo.png"
              alt="ADGEMINCO"
              className="h-5 w-auto"
            />
            <p className="font-calibri mt-5 text-[14px] font-light leading-tight text-white">
              {t("description")}
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center bg-[#2F6FB8] text-white transition-colors hover:bg-white hover:text-[#2F6FB8]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M23 12s0-3.4-.4-5c-.3-1-1-1.8-2-2C18.7 4.5 12 4.5 12 4.5s-6.7 0-8.6.5c-1 .2-1.8 1-2 2C1 8.6 1 12 1 12s0 3.4.4 5c.3 1 1 1.8 2 2 1.9.5 8.6.5 8.6.5s6.7 0 8.6-.5c1-.2 1.8-1 2-2 .4-1.6.4-5 .4-5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center bg-[#2F6FB8] text-white transition-colors hover:bg-white hover:text-[#2F6FB8]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M6.9 21H3.4V9h3.5v12zM5.1 7.4A2.1 2.1 0 1 1 5.1 3a2.1 2.1 0 0 1 0 4.4zM21 21h-3.5v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.7V9H13v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("menuTitle")}
            </h3>
            <ul className="mt-4 space-y-2">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="font-calibri flex items-center gap-2 text-[14px] font-light uppercase text-white transition-all hover:font-bold hover:text-[#2F6FB8]"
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

          {/* Office + phone */}
          <div className="sm:shrink-0">
            <h3 className="font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("officeTitle")}
            </h3>
            <p className="font-calibri mt-3 text-[14px] font-light leading-snug text-white">
              {t.raw("officeLines").map((line: string) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </p>

            <h3 className="mt-8 font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("phoneTitle")}
            </h3>
            <p className="font-calibri mt-3 text-[14px] font-light leading-snug text-white">
              <span className="block">{t("phoneLabel")}</span>
              <span className="block">{t("phoneNumber")}</span>
            </p>
          </div>

          {/* Write to us */}
          <div className="sm:w-[300px] sm:shrink-0">
            <h3 className="font-medium uppercase tracking-wide text-white" style={{ fontSize: '17px' }}>
              {t("writeTitle")}
            </h3>
            <p className="font-calibri mt-3 text-[14px] font-light leading-snug text-white">
              {t("writeText")}
            </p>
            <form
              className="mt-4 flex"
              onSubmit={(e) => e.preventDefault()}
              aria-label={t("writeTitle")}
            >
              <input
                type="text"
                placeholder={t("writePlaceholder")}
                aria-label={t("writePlaceholder")}
                className="font-calibri min-w-0 flex-1 bg-white px-3 py-2 text-[14px] text-brand-navy outline-none placeholder:text-slate-400"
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
            <a href="#" className="transition-colors hover:text-[#2F6FB8]">
              {t("terms")}
            </a>
            <a href="#" className="transition-colors hover:text-[#2F6FB8]">
              {t("privacy")}
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/adgeminco-logo-navy.png"
            alt="ADGEMINCO"
            className="h-4 w-auto"
          />
        </div>
      </div>
    </footer>
  );
}
