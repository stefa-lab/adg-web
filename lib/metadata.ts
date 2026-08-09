import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

const SITIO = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adgeminco.pe";

/**
 * Título y enlaces alternativos de cada página.
 *
 * Antes las 18 direcciones del sitio compartían el mismo título, así que en
 * Google salían todas iguales y no se distinguía una de otra.
 *
 * El nombre sale de `bannerBadge`, que es la etiqueta que ya lleva cada página
 * en su propio banner: Soluciones, Talento, Proveedores… No se inventa texto.
 */
export async function metadataDeSeccion(
  locale: string,
  namespace: string,
  ruta: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const seccion = t("bannerBadge");

  return {
    // "Adgeminco | Adgeminco" no tendría sentido, así que la marca solo se
    // añade cuando el nombre de la sección no la lleva ya.
    title: seccion.includes("Adgeminco") ? seccion : `${seccion} | Adgeminco`,
    alternates: {
      canonical: `${SITIO}/${locale}${ruta}`,
      languages: Object.fromEntries(
        routing.locales.map((otro) => [otro, `${SITIO}/${otro}${ruta}`]),
      ),
    },
  };
}
