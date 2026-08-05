import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { SuppliersContent } from "@/components/suppliers-content";

export default function SuppliersPage() {
  const t = useTranslations("pages.suppliers");

  return (
    <>
      <PageBanner
        image="/images/banners/proveedores.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <SuppliersContent />
    </>
  );
}
