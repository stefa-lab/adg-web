import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { TalentContent } from "@/components/talent-content";
import { TalentJobs } from "@/components/talent-jobs";
import { AREAS, LOCATIONS, UNITS, getJobs } from "@/lib/jobs";

export default function TalentPage() {
  const t = useTranslations("pages.talent");

  return (
    <>
      <PageBanner
        image="/images/banners/talento.jpg"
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
