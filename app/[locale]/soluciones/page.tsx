import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { SolutionsHub } from "@/components/solutions-hub";

export default function SolutionsPage() {
  const t = useTranslations("pages.solutions");

  return (
    <>
      <PageBanner
        // Por ahora las tres páginas comparten el banner de Servicios.
        // Sube soluciones.jpg a /images/banners/ para darle uno propio.
        image="/images/banners/servicios.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <SolutionsHub />
    </>
  );
}
