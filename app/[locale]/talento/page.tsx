import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/page-banner";
import { TalentContent } from "@/components/talent-content";
import { TalentJobs } from "@/components/talent-jobs";
import { AREAS, LOCATIONS, UNITS, getJobs } from "@/lib/jobs";

export default function TalentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(use(params).locale);

  const t = useTranslations("pages.talent");

  return (
    <>
      <PageBanner
        image="/images/banners/talento.jpg"
        mobileImage={{
          src: "/images/banners/talento-movil.jpg",
          width: 2540,
          height: 2206,
        }}
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <TalentContent />
      <TalentJobs
        jobs={getJobs()}
        areas={AREAS}
        locations={LOCATIONS}
        units={UNITS}
      />
    </>
  );
}
