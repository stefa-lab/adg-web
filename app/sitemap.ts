import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
// import { getJobs } from "@/lib/jobs";  ← vuelve con las convocatorias

/**
 * Mapa del sitio para los buscadores. Se genera solo a partir de las rutas y de
 * las convocatorias que haya en ese momento, así que no hay que mantenerlo a
 * mano: cuando conectemos Zoho, las nuevas convocatorias entran aquí solas.
 */
const RUTAS = [
  "",
  "/adgeminco",
  "/soluciones",
  "/soluciones/servicios-adgeminco",
  "/soluciones/operaciones-y-proyectos",
  "/proveedores",
  "/talento",
  "/canal-etico",
  "/contacto",
];

/**
 * Dominio definitivo. Cámbialo cuando esté contratado; mientras tanto los
 * buscadores no leen este archivo porque el sitio aún no está publicado.
 */
const SITIO = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adgeminco.pe";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = RUTAS.flatMap((ruta) =>
    routing.locales.map((locale) => ({
      url: `${SITIO}/${locale}${ruta}`,
      lastModified: new Date(),
      // La portada pesa más que el resto; las secciones internas van parejas.
      priority: ruta === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((otro) => [otro, `${SITIO}/${otro}${ruta}`]),
        ),
      },
    })),
  );

  // Las convocatorias no entran: mientras el listado esté fuera de la web no
  // hay forma de llegar a ellas, y no tiene sentido ofrecérselas a Google.
  // Cuando vuelva el listado con Zoho, se recupera este bloque:
  //
  //   const convocatorias = getJobs().flatMap((job) =>
  //     routing.locales.map((locale) => ({
  //       url: `${SITIO}/${locale}/talento/${job.slug}`,
  //       lastModified: new Date(job.publishedAt),
  //       priority: 0.6,
  //     })),
  //   );

  return paginas;
}
