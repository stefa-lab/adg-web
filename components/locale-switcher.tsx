"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitcher({
  label,
  variant = "light",
}: {
  label: string;
  variant?: "light" | "dark";
}) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function toggleLocale() {
    const next =
      routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
    router.replace(pathname, { locale: next });
  }

  const isDark = variant === "dark";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="flex flex-col items-start leading-tight text-left"
    >
      <span className="font-semibold">
        {routing.locales.map((l, index) => (
          <span key={l}>
            {index > 0 && (
              <span className={`mx-1.5 ${isDark ? "text-brand-navy" : "text-white"}`}>
                /
              </span>
            )}
            <span
              className={
                l === locale
                  ? "text-brand-blue"
                  : isDark
                    ? "text-brand-navy"
                    : "text-white"
              }
            >
              {l.toUpperCase()}
            </span>
          </span>
        ))}
      </span>
      <span
        className={`font-calibri ${isDark ? "text-brand-navy/60" : "text-brand-gray-light"}`}
      >
        {label}
      </span>
    </button>
  );
}
