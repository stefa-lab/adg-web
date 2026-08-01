import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { ServicesOperations } from "@/components/services-operations";

export default function ServicesPage() {
  const t = useTranslations("pages.services");

  return (
    <>
      <PageBanner
        image="/images/banners/servicios.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <ServicesOperations />
    </>
  );
}
