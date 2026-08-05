import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    // Los archivos originales en /public no se tocan: Next genera versiones
    // más livianas y del tamaño exacto que pide cada pantalla, y las guarda
    // en caché. AVIF pesa menos que WebP donde el navegador lo soporta.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80, 90],
    // 31 días: las fotos no cambian, así que no hace falta re-optimizarlas.
    minimumCacheTTL: 2678400,
  },
};

export default withNextIntl(nextConfig);
