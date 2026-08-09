import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { metadataDeSeccion } from "@/lib/metadata";
import { PageBanner } from "@/components/page-banner";
import { SuppliersContent } from "@/components/suppliers-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return metadataDeSeccion((await params).locale, "pages.suppliers", "/proveedores");
}

export default function SuppliersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(use(params).locale);

  const t = useTranslations("pages.suppliers");

  return (
    <>
      <PageBanner
        image="/images/banners/proveedores.jpg"
        mobileImage={{
          src: "/images/banners/proveedores-movil.jpg",
          width: 2540,
          height: 2206,
        }}
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <SuppliersContent />
    </>
  );
}
