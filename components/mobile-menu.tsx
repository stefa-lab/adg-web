"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";

type NavItem = { href: string; key: string };

/** Hamburger. Both headers render one; they share a single panel. */
export function MobileMenuButton({
  onOpen,
  open,
  variant = "light",
}: {
  onOpen: () => void;
  open: boolean;
  variant?: "light" | "dark";
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Abrir menú"
      aria-expanded={open}
      className={`flex h-11 w-11 items-center justify-center lg:hidden ${
        variant === "dark" ? "text-brand-navy" : "text-white"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="h-6 w-6"
      >
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>
  );
}

/**
 * Slide-out navigation. Rendered once for the whole site so there is only ever
 * one dialog and one scroll lock, no matter which header triggered it.
 */
export function MobileMenuPanel({
  items,
  open,
  onClose,
}: {
  items: readonly NavItem[];
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations();
  const pathname = usePathname();

  // Close when navigating to another page.
  useEffect(() => {
    onClose();
    // Only the path change should close it, not a new onClose identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Prevent the page behind the panel from scrolling, and allow Esc to close.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        // Hidden from assistive tech while closed, since it stays mounted.
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[85%] max-w-sm flex-col bg-brand-navy transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
          <Image
            src="/images/logo/adgeminco-logo.png"
            alt="ADGEMINCO"
            width={3757}
            height={436}
            sizes="180px"
            quality={90}
            className="h-5 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            tabIndex={open ? 0 : -1}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-4">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                tabIndex={open ? 0 : -1}
                className="block border-b border-white/10 py-2.5"
              >
                <span
                  className={`block text-[16px] uppercase tracking-wide ${
                    isActive
                      ? "font-bold text-[#45B4E8]"
                      : "font-medium text-white"
                  }`}
                >
                  {t(`nav.${item.key}.title`)}
                </span>
                <span className="font-calibri block text-sm text-white/70">
                  {t(`nav.${item.key}.subtitle`)}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Larger than the header's 12px switcher: this one is tapped, not
            clicked, and needs a finger-sized target. */}
        <div className="border-t border-white/15 px-6 py-5 text-base">
          <LocaleSwitcher label={t("topbar.langLabel")} />
        </div>
      </div>
    </>
  );
}
