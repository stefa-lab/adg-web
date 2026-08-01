import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { EthicsContent } from "@/components/ethics-content";

export default function EthicsPage() {
  const t = useTranslations("pages.ethics");

  return (
    <>
      <PageBanner
        image="/images/banners/canal-etico.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <EthicsContent />
    </>
  );
}
