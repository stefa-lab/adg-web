import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { metadataDeSeccion } from "@/lib/metadata";
import { PageBanner } from "@/components/page-banner";
import { AboutContent } from "@/components/about-content";
import { AboutBelief } from "@/components/about-belief";
import { AboutValues } from "@/components/about-values";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return metadataDeSeccion((await params).locale, "pages.about", "/adgeminco");
}

export default function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(use(params).locale);

  const t = useTranslations("pages.about");

  return (
    <>
      <PageBanner
        image="/images/banners/adgeminco.png"
        mobileImage={{
          src: "/images/banners/adgeminco-movil.jpg",
          width: 2540,
          height: 2206,
        }}
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <AboutContent />
      <AboutBelief />
      <AboutValues />
    </>
  );
}
