import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { metadataDeSeccion } from "@/lib/metadata";
import { PageBanner } from "@/components/page-banner";
import { AdgemincoServices } from "@/components/adgeminco-services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return metadataDeSeccion((await params).locale, "pages.adgemincoServices", "/soluciones/servicios-adgeminco");
}

export default function AdgemincoServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(use(params).locale);

  const t = useTranslations("pages.adgemincoServices");

  return (
    <>
      <PageBanner
        image="/images/banners/servicios-adgeminco.jpg"
        mobileImage={{
          src: "/images/banners/servicios-adgeminco-movil.jpg",
          width: 2540,
          height: 2206,
        }}
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <AdgemincoServices />
    </>
  );
}
