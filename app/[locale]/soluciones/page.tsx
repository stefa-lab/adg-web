import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { metadataDeSeccion } from "@/lib/metadata";
import { PageBanner } from "@/components/page-banner";
import { SolutionsHub } from "@/components/solutions-hub";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return metadataDeSeccion((await params).locale, "pages.solutions", "/soluciones");
}

export default function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(use(params).locale);

  const t = useTranslations("pages.solutions");

  return (
    <>
      <PageBanner
        // Por ahora las tres páginas comparten el banner de Servicios.
        // Sube soluciones.jpg a /images/banners/ para darle uno propio.
        image="/images/banners/servicios.jpg"
        // El celular sí tiene imagen propia: la de escritorio es panorámica y
        // en el teléfono se recortaba muchísimo.
        mobileImage={{
          src: "/images/banners/soluciones-movil.jpg",
          width: 2540,
          height: 2206,
        }}
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <SolutionsHub />
    </>
  );
}
