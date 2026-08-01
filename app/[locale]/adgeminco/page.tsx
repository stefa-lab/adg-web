import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { AboutContent } from "@/components/about-content";
import { AboutBelief } from "@/components/about-belief";
import { AboutValues } from "@/components/about-values";

export default function AboutPage() {
  const t = useTranslations("pages.about");

  return (
    <>
      <PageBanner
        image="/images/banners/adgeminco.png"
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
