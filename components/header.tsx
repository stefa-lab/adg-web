"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";

const navItems = [
  { href: "/", key: "home" },
  { href: "/adgeminco", key: "about" },
  { href: "/servicios", key: "services" },
  { href: "/proveedores", key: "suppliers" },
  { href: "/talento", key: "talent" },
  { href: "/canal-etico", key: "ethics" },
  { href: "/contacto", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();

  const lineRef = useRef<HTMLDivElement>(null);
  const stickyLineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stickyItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const [stickyIndicator, setStickyIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const [isSticky, setIsSticky] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Detect scroll to toggle sticky header
  useEffect(() => {
    function handleScroll() {
      const header = headerRef.current;
      if (header) {
        const headerBottom = header.offsetTop + header.offsetHeight;
        setIsSticky(window.scrollY > headerBottom);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Measure original header indicator
  useEffect(() => {
    function measure() {
      const activeIndex = navItems.findIndex((item) => item.href === pathname);
      const el = itemRefs.current[activeIndex];
      const line = lineRef.current;
      if (el && line) {
        const elRect = el.getBoundingClientRect();
        const lineRect = line.getBoundingClientRect();
        setIndicator({
          left: elRect.left - lineRect.left,
          width: elRect.width,
        });
      }
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname]);

  // Measure sticky header indicator
  useEffect(() => {
    function measureSticky() {
      const activeIndex = navItems.findIndex((item) => item.href === pathname);
      const el = stickyItemRefs.current[activeIndex];
      const line = stickyLineRef.current;
      if (el && line) {
        const elRect = el.getBoundingClientRect();
        const lineRect = line.getBoundingClientRect();
        setStickyIndicator({
          left: elRect.left - lineRect.left,
          width: elRect.width,
        });
      }
    }

    if (isSticky) {
      // Small delay to let DOM render
      requestAnimationFrame(measureSticky);
    }
    window.addEventListener("resize", measureSticky);
    return () => window.removeEventListener("resize", measureSticky);
  }, [pathname, isSticky]);

  return (
    <>
      {/* Original header (absolute, transparent) */}
      <header ref={headerRef} className="absolute inset-x-0 top-0 z-20 bg-transparent">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center py-5 text-xs">
            <Link href="/" className="flex flex-[5] items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo/adgeminco-logo.png"
                alt="ADGEMINCO"
                className="h-5 w-auto"
              />
            </Link>

            <Link
              href="/proveedores"
              className="flex flex-1 flex-col items-start leading-tight"
            >
              <span className="font-medium uppercase text-white">
                {t("topbar.phone")}
              </span>
              <span className="font-calibri text-brand-gray-light">
                {t("topbar.office")}
              </span>
            </Link>

            <div className="flex flex-1">
              <LocaleSwitcher label={t("topbar.langLabel")} />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <div ref={lineRef} className="relative h-[2px] w-full bg-white">
            <div
              className="absolute top-1/2 h-[4px] -translate-y-1/2 bg-brand-blue transition-all duration-300"
              style={{ left: indicator.left, width: indicator.width }}
            />
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <nav className="flex items-center py-4">
            {navItems.map((item, index) => {
              return (
                <div
                  key={item.key}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className="relative flex flex-1 items-center justify-center px-2"
                >
                  {index > 0 && (
                    <div className="absolute left-0 h-6 w-[2px] bg-white" />
                  )}
                  <Link
                    href={item.href}
                    className="group flex flex-col items-center text-center leading-tight text-white"
                  >
                    <span className="text-[16px] font-medium uppercase tracking-wide transition-all duration-200 group-hover:font-bold">
                      {t(`nav.${item.key}.title`)}
                    </span>
                    <span className="font-calibri text-sm text-white">
                      {t(`nav.${item.key}.subtitle`)}
                    </span>
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Sticky header (fixed, white background) */}
      <div
        className={`fixed inset-x-0 top-0 z-50 bg-white shadow-md transition-all duration-300 ${
          isSticky ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center px-6 py-3">
          {/* Logo */}
          <Link href="/" className="mr-6 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/adgeminco-logo-navy.png"
              alt="ADGEMINCO"
              className="h-5 w-auto"
            />
          </Link>

          {/* Nav items */}
          <nav className="flex flex-1 items-center">
            {navItems.map((item, index) => (
              <div
                key={item.key}
                ref={(el) => {
                  stickyItemRefs.current[index] = el;
                }}
                className="relative flex flex-1 items-center justify-center px-2"
              >
                {index > 0 && (
                  <div className="absolute left-0 h-5 w-[1px] bg-brand-navy/20" />
                )}
                <Link
                  href={item.href}
                  className="group flex flex-col items-center text-center leading-tight text-brand-navy transition-colors duration-200 hover:text-[#45B4E8]"
                >
                  <span className="text-[13px] font-medium uppercase tracking-wide transition-all duration-200 group-hover:font-bold">
                    {t(`nav.${item.key}.title`)}
                  </span>
                  <span className="font-calibri text-[11px] transition-all duration-200 group-hover:font-bold">
                    {t(`nav.${item.key}.subtitle`)}
                  </span>
                </Link>
              </div>
            ))}
          </nav>

          {/* Language switcher */}
          <div className="ml-6 shrink-0 text-xs">
            <LocaleSwitcher label={t("topbar.langLabel")} variant="dark" />
          </div>
        </div>

        {/* Bottom indicator line */}
        <div className="mx-auto max-w-[1200px] px-6">
          <div ref={stickyLineRef} className="relative h-[2px] w-full">
            <div
              className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-brand-blue transition-all duration-300"
              style={{ left: stickyIndicator.left, width: stickyIndicator.width }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
