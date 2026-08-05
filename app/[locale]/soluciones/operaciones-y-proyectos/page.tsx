import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { ServicesOperations } from "@/components/services-operations";

export default function OperationsPage() {
  const t = useTranslations("pages.operations");

  return (
    <>
      <PageBanner
        image="/images/banners/operaciones-y-proyectos.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <ServicesOperations />
    </>
  );
}
