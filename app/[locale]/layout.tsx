import type { Metadata } from "next";
import { Alegreya_Sans_SC, Carlito } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import "../globals.css";

const alegreyaSansSC = Alegreya_Sans_SC({
  variable: "--font-alegreya-sans-sc",
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
});

// Calibri solo existe en Windows. En iPhone y Android la cadena caía en
// Optima, que se ve muy distinta. Carlito es libre y comparte las medidas de
// Calibri, así que entra como recambio sin mover ni un renglón de sitio.
const carlito = Carlito({
  variable: "--font-carlito",
  weight: ["400", "700"],
  subsets: ["latin"],
});

/**
 * Título del sitio. Sale de `hero.title`, que es lo que ya dice la portada:
 * "Gestión Minera" en español y "Mining Management" en inglés. Antes era un
 * texto fijo en español ("Gerenciamiento en Minería") que se les ponía igual a
 * las páginas en inglés.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: `Adgeminco | ${t("title")}`,
    description:
      "Adgeminco es una compañía especialista en gerenciamiento de empresas mineras.",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Sin esto next-intl no sabe el idioma hasta que llega la petición, así que
  // Next marca todas las rutas como dinámicas y las rehace en cada visita.
  // Declarándolo aquí y en cada página, el HTML se genera una sola vez al
  // compilar y luego se sirve tal cual.
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${alegreyaSansSC.variable} ${carlito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
