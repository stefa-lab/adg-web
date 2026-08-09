import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Los archivos originales en /public no se tocan: Next genera versiones
    // más livianas y del tamaño exacto que pide cada pantalla, y las guarda
    // en caché. AVIF pesa menos que WebP donde el navegador lo soporta.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80, 90],
    // A la lista que trae Next (…, 256, 384) le faltaba un escalón antes de
    // 640: los logos necesitan unos 400px y saltaban directamente a 640.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 448, 512],
    // 31 días: las fotos no cambian, así que no hace falta re-optimizarlas.
    minimumCacheTTL: 2678400,
  },
};

export default withNextIntl(nextConfig);
