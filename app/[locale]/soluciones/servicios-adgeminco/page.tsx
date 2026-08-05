import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { AdgemincoServices } from "@/components/adgeminco-services";

export default function AdgemincoServicesPage() {
  const t = useTranslations("pages.adgemincoServices");

  return (
    <>
      <PageBanner
        image="/images/banners/servicios-adgeminco.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <AdgemincoServices />
    </>
  );
}
