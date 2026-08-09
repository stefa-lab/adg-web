import type { MetadataRoute } from "next";

const SITIO = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adgeminco.pe";

/**
 * Permite la indexación completa y le indica a los buscadores dónde está el
 * mapa del sitio. Sin este archivo, Google tiene que descubrir las páginas a
 * base de seguir enlaces, que es más lento y menos fiable.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITIO}/sitemap.xml`,
  };
}
